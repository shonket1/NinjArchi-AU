import re
import os

# Get the absolute path to the template file relative to this script
script_dir = os.path.dirname(os.path.abspath(__file__))
file_path = os.path.normpath(os.path.join(script_dir, '..', '.ninjarchi', 'templates', 'data-model-template.md'))
with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

# Replace Australian/GDPR with AU/APPs
replacements = {
    r'Privacy Act 1988 \(APPs\)/Privacy Act 1988 Status': 'Privacy Act 1988 (APPs) Status',
    r'Privacy Act 1988 \(APPs\)/Privacy Act 1988 Considerations': 'Privacy Act 1988 (APPs) Considerations',
    r'Privacy Act 1988 \(APPs\)/Privacy Act 1988': 'Privacy Act 1988 (APPs)',
    r'Australian Data Protection Act 2018': 'Privacy Act 1988',
    r'ICO Registration': 'OAIC Notification',
    r'ICO-XXXXXXXX': 'OAIC-XXXXXXXX',
    r'ICO Consultation Required': 'OAIC Consultation Required',
    r'consult ICO before processing': 'consult OAIC before processing',
    r'ICO Notification Deadline': 'OAIC Notification Deadline',
    r'ICO Data Protection': 'OAIC Data Protection',
    r'HMRC': 'ATO',
    r'Financial Conduct Authority - Australian': 'APRA Regulations (CPS 234)',
    r'Australian Public Sector': 'Australian Government',
    r'Australian-Australian Data Transfers': 'Cross-Border Data Transfers (APPs)',
    r'Australian-US Data Transfers': 'SOCI Act Data Storage Requirements',
    r'Australian version: Privacy Act 1988': 'AU version: Privacy Act 1988',
    r'Australian implementation of Privacy Act 1988 \(APPs\)': 'Australian Privacy Principles',
    r'Australian financial conduct rules': 'Australian financial conduct rules',
    r'Australian government cloud security': 'Australian government cloud security',
    r'Australian government data standards': 'Australian government data standards',
    r'Australian National Data Strategy': 'Australian Data Strategy',
    r'Privacy Act 1988 \(APPs\) Art 6\(1\)\(b\)': 'APP 3 (Collection of solicited personal information)',
    r'Privacy Act 1988 \(APPs\) Article 9': 'APP 3.3 (Sensitive Information)',
    r'Privacy Act 1988 \(APPs\) Article 35': 'OAIC PIA Guidelines',
    r'Privacy Act 1988 \(APPs\) requirement': 'APP requirement'
}

for pattern, repl in replacements.items():
    content = re.sub(pattern, repl, content)

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(content)
print('Successfully updated template.')
