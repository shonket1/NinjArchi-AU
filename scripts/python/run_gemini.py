import os
import sys
import argparse

try:
    from google import genai
except ImportError:
    print("Error: The 'google-genai' package is required.")
    print("Please install it using: pip install google-genai")
    sys.exit(1)

def run_ninjarchi_gemini(command_file, context_file, user_inputs):
    """
    Executes a Ninjarchi compiled command against the Gemini API.
    """
    api_key = os.environ.get("GEMINI_API_KEY")
    if not api_key:
        print("Error: GEMINI_API_KEY environment variable is not set.")
        print("Please set it: setx GEMINI_API_KEY 'your_api_key' (Windows) or export GEMINI_API_KEY='your_api_key' (Mac/Linux)")
        sys.exit(1)

    client = genai.Client(api_key=api_key)

    # Load the compiled Ninjarchi prompt
    try:
        with open(command_file, 'r', encoding='utf-8') as f:
            system_prompt = f.read()
    except FileNotFoundError:
        print(f"Error: Command file '{command_file}' not found.")
        sys.exit(1)

    # Load the user's architecture context
    try:
        with open(context_file, 'r', encoding='utf-8') as f:
            architecture_context = f.read()
    except FileNotFoundError:
        print(f"Error: Context file '{context_file}' not found.")
        sys.exit(1)

    # Combine everything into a single powerful prompt
    full_prompt = (
        f"{system_prompt}\n\n"
        "--- THE ARCHITECTURE CONTEXT ---\n"
        f"{architecture_context}\n\n"
        "--- USER INPUTS ---\n"
        f"{user_inputs}\n\n"
        "Please output the final Markdown assessment based on the template logic."
    )

    print("Sending request to Gemini API (gemini-2.5-pro)...")
    
    # Initialize the model and generate content
    response = client.models.generate_content(
        model='gemini-2.5-pro',
        contents=full_prompt
    )
    
    print("\n" + "="*50)
    print("GEMINI OUTPUT")
    print("="*50 + "\n")
    print(response.text)
    
    # Ask to save
    save_file = input("\nEnter a filename to save this output (or press Enter to skip): ")
    if save_file:
        with open(save_file, 'w', encoding='utf-8') as f:
            f.write(response.text)
        print(f"Saved to {save_file}")

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Ninjarchi Gemini CLI Runner")
    parser.add_argument("--command", required=True, help="Path to the compiled Gemini command (e.g., ninjarchi-gemini/commands/au-nsw-daf.md)")
    parser.add_argument("--context", required=True, help="Path to the architecture markdown file (e.g., projects/001-test-project/architecture.md)")
    parser.add_argument("--inputs", required=True, help="String containing the required inputs (e.g., 'ETC: $6M, Target: Gate 3')")
    
    args = parser.parse_args()
    
    run_ninjarchi_gemini(args.command, args.context, args.inputs)
