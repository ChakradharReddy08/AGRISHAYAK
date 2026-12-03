import re

app_path = r'C:\Users\narec\OneDrive\Desktop\CAPSTONE\AGRISAHAYAK_Presentation_Ready\farm_direct_app\js\app.js'
with open(app_path, 'r', encoding='utf-8', errors='ignore') as f:
    text = f.read()

# Remove the double newlines
text = text.replace('\n\n', '\n')

# Find the messed up Your Rating and restore it correctly!
# The messed up part was: Your Rating: " + "*".repeat(o.rating) + "
text = text.replace('Your Rating: " + "*".repeat(o.rating) + "', "Your Rating: ${'*'.repeat(o.rating)}")

# Let's also restore the 'hasReviewed' block if it was mangled by my previous remove_block.py
# Actually, wait. My remove_block.py DID remove the hasReviewed block, which caused MORE stray backticks!
# But since I don't have the backup, I can't easily restore the hasReviewed block unless I know exactly what it was.
# Luckily, the syntax error node -c app.js originally complained about was at line 1985.
