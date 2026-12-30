अर्जुन मैथ इंस्टीट्यूट (Arjun's Elite Math Institute)

A modern, responsive tuition institute website designed for Director Arjun, built with HTML5, CSS3, and Vanilla JavaScript. Ready for GitHub Pages deployment and showcasing on LinkedIn.

Features
Brand-Matched Obsidian & Gold Theme: Styled around the official Arjun's Elite Math Institute shield emblem.
Director Profile Section: Features Director Arjun's portrait, teaching approach, and batch highlights.
Responsive Design: Looks sharp across mobile, tablet, and desktop devices.
Clear Batch, Student & Fee Structure: Dedicated cards and a summary table covering all 3 active batches (32 students total).
Interactive Monthly Fee Calculator: Estimate monthly fees by batch and number of students with one-click WhatsApp inquiry.
Student Sign-In & Registration Portal: Opens automatically on first visit (with a Skip option), switches between Sign-In & Registration tabs, updates the navbar with the signed-in student's name, and supports sending registration details directly to WhatsApp. (Demo frontend auth via localStorage.)
Direct Call & WhatsApp Integration: Instant call and pre-filled WhatsApp message links connected to +91 7078192392.
FAQ Accordion & Scroll Animations: Smooth interactions using pure Vanilla JavaScript.
SEO & Social Preview Ready: Meta description and Open Graph tags (including logo preview) for LinkedIn and WhatsApp sharing.
Batches, Students & Monthly Fees
Batch	Classes	Subjects & Focus	Current Students	Monthly Fee (Per Student)
Batch 1	Nursery to Class 5	Basic Math & English	18	₹200 / month
Batch 2	Class 6 to Class 8	Math & English (Special focus on English Grammar)	8	₹250 / month
Batch 3	Class 9 (and 10)	Special Mathematics	6	₹300 / month
Total	3 Active Batches	—	32 Students	—
Contact
Director: Arjun
Call & WhatsApp: +91 7078192392
Project Structure
text
arjun-math-institute/
├── index.html                  # Main webpage structure & Open Graph tags
├── css/
│   └── style.css               # Obsidian-navy & gold theme, animations, responsive layout
├── js/
│   └── script.js               # Fee calculator, FAQ, mobile nav & WhatsApp form logic
├── assets/
│   ├── logo.png                # Official Arjun's Elite Math Institute emblem
│   ├── director-arjun.jpg      # Director Arjun portrait photo
│   └── favicon.svg             # Backup vector icon
├── .gitignore
└── README.md
How to Run Locally in VS Code
Open the arjun-math-institute folder in VS Code (File → Open Folder).
Install the Live Server extension by Ritwick Dey (Ctrl + Shift + X).
Right-click index.html → choose Open with Live Server. (Or simply double-click index.html to open it in any browser.)
How to Deploy on GitHub Pages
Create a new public repository on GitHub (e.g., arjun-math-institute).
Upload/push all files from this folder to the repository.
Go to Settings → Pages → choose Branch: main, folder / (root) → click Save.
Share your live link (https://<your-username>.github.io/arjun-math-institute/) on LinkedIn and WhatsApp!