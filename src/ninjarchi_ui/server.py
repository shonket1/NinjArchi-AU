import os
import sys
import json
import glob
import yaml
from http.server import SimpleHTTPRequestHandler, HTTPServer
import urllib.parse

# Import Gemini SDK
try:
    from google import genai
except ImportError:
    print("Error: The 'google-genai' package is required.")
    sys.exit(1)

# Ensure we're running from the root of the repository
ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
STATIC_DIR = os.path.join(ROOT_DIR, 'src', 'ninjarchi_ui', 'static')
SCHEMAS_DIR = os.path.join(ROOT_DIR, 'src', 'schemas', 'commands')
GEMINI_DIR = os.path.join(ROOT_DIR, 'ninjarchi-gemini', 'commands')

def is_safe_path(base_dir, path, is_file=True):
    """
    Check if the path is safe and stays within the base_dir.
    """
    base_dir = os.path.realpath(base_dir)
    requested_path = os.path.realpath(path)
    return os.path.commonpath([base_dir, requested_path]) == base_dir

class NinjarchiUIHandler(SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path == '/':
            self.path = '/index.html'
            
        if self.path == '/api/schemas':
            schemas = []
            yaml_files = glob.glob(os.path.join(SCHEMAS_DIR, "*.yaml"))
            for yf in yaml_files:
                try:
                    with open(yf, 'r', encoding='utf-8') as f:
                        data = yaml.safe_load(f)
                        schemas.append(data)
                except Exception as e:
                    pass
            
            response_data = json.dumps(schemas).encode('utf-8')
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.send_header('Content-Length', str(len(response_data)))
            self.end_headers()
            self.wfile.write(response_data)
            return
            
        if self.path == '/index.html':
            filepath = os.path.join(STATIC_DIR, 'index.html')
            if os.path.exists(filepath):
                with open(filepath, 'rb') as f:
                    content = f.read()
                self.send_response(200)
                self.send_header('Content-type', 'text/html')
                self.send_header('Content-Length', str(len(content)))
                self.end_headers()
                self.wfile.write(content)
            else:
                self.send_error(404, "File not found")
            return
            
        # Fallback to SimpleHTTPRequestHandler for other static assets if any
        super().do_GET()

    def do_POST(self):
        if self.path == '/api/generate':
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length)
            payload = json.loads(post_data.decode('utf-8'))
            
            command_id = payload.get('command_id', '')
            context_folder = payload.get('context_folder', '')
            inputs_dict = payload.get('inputs', {})
            
            # Format inputs into a string
            inputs_string = "\n".join([f"{k}: {v}" for k, v in inputs_dict.items()])
            if not inputs_string:
                inputs_string = "No specific inputs provided."
                
            # Sanitize inputs
            # Strip 'na.' prefix if it exists in command_id and ensure it only contains filename safely
            filename_id = os.path.basename(command_id.replace('na.', ''))

            # Ensure full context path is bounded within ROOT_DIR
            root_base = os.path.abspath(ROOT_DIR)
            safe_context_folder = str(context_folder).lstrip(os.sep)
            if os.altsep:
                safe_context_folder = safe_context_folder.lstrip(os.altsep)
            full_context_path = os.path.abspath(os.path.join(root_base, safe_context_folder))
            if os.path.commonpath([root_base, full_context_path]) != root_base:
                self.send_error(400, "Invalid context folder path.")
                return
            
            # Chat mode uses a built-in system prompt
            if command_id == 'chat':
                system_prompt = (
                    "You are NinjArchi AI, an expert enterprise architecture assistant. "
                    "You help users with governance, compliance (especially Australian frameworks like "
                    "Essential Eight, IRAP, NSW DAF, Privacy Act 1988), architecture patterns, "
                    "data modelling, stakeholder analysis, and project delivery. "
                    "Answer the user's question concisely using any provided project context. "
                    "Use markdown formatting for clarity."
                )
            else:
                command_file = os.path.join(GEMINI_DIR, f"{filename_id}.md")
                
                if not is_safe_path(GEMINI_DIR, command_file):
                    self.send_error(400, f"Invalid command ID: {command_id}")
                    return

                if not os.path.exists(command_file):
                    self.send_error(400, f"Compiled command file not found: {command_file}")
                    return
                    
                # Read compiled system prompt
                with open(command_file, 'r', encoding='utf-8') as f:
                    system_prompt = f.read()
                
            # Read all .md files in context_folder
            architecture_context = ""
            if os.path.isdir(full_context_path):
                md_files = glob.glob(os.path.join(full_context_path, "*.md"))
                for md in md_files:
                    with open(md, 'r', encoding='utf-8') as f:
                        architecture_context += f"\n\n--- FILE: {os.path.basename(md)} ---\n"
                        architecture_context += f.read()
            elif os.path.isfile(full_context_path):
                with open(full_context_path, 'r', encoding='utf-8') as f:
                    architecture_context = f.read()
            
            # Append any files uploaded directly from the UI
            uploaded_files = payload.get('uploaded_files', {})
            for fname, fcontent in uploaded_files.items():
                architecture_context += f"\n\n--- UPLOADED FILE: {fname} ---\n{fcontent}"
            
            if not architecture_context.strip():
                self.send_error(400, f"No context found in folder: {full_context_path} and no files uploaded.")
                return
                
            # Prepare Gemini call
            full_prompt = (
                f"{system_prompt}\n\n"
                f"--- THE ARCHITECTURE CONTEXT ---\n"
                f"{architecture_context}\n\n"
                f"--- USER INPUTS ---\n"
                f"{inputs_string}\n\n"
                f"Please output the final Markdown assessment based on the template logic."
            )
            
            api_key = os.environ.get("GEMINI_API_KEY")
            if not api_key:
                self.send_error(500, "GEMINI_API_KEY environment variable is not set.")
                return
                
            try:
                client = genai.Client(api_key=api_key)
                print(f"Sending prompt to Gemini (Command: {command_id})...")
                response = client.models.generate_content(
                    model='gemini-2.5-pro',
                    contents=full_prompt
                )
                
                # Auto-save to project folder
                save_path = ""
                if context_folder and command_id != 'chat':
                    save_dir = os.path.join(full_context_path, "generated")
                    os.makedirs(save_dir, exist_ok=True)
                    from datetime import datetime
                    timestamp = datetime.now().strftime("%Y%m%d-%H%M%S")
                    save_filename = f"{filename_id}-{timestamp}.md"
                    save_path = os.path.join(save_dir, save_filename)
                    with open(save_path, 'w', encoding='utf-8') as f:
                        f.write(response.text)
                    print(f"Saved output to: {save_path}")
                
                self.send_response(200)
                self.send_header('Content-type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps({
                    "markdown": response.text,
                    "save_path": save_path
                }).encode('utf-8'))
            except Exception as e:
                self.send_error(500, str(e))
            return

def run(server_class=HTTPServer, handler_class=NinjarchiUIHandler, port=8000):
    server_address = ('', port)
    httpd = server_class(server_address, handler_class)
    print(f"Starting Ninjarchi Assistive UI on http://localhost:{port}")
    httpd.serve_forever()

if __name__ == '__main__':
    run()
