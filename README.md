# 🧑‍🦳 Age Verifier 🚀

A simple JavaScript project that calculates a person’s age based on their year of birth and selected gender, then displays a matching image and description.  
This project was created to practice **JavaScript DOM manipulation, event handling, and conditional logic**.

---

## 📋 About the Project

This project allows the user to:
- Enter their **year of birth**
- Select **gender** (Male or Female)
- Display:
  - The calculated **age**
  - The **gender**
  - A **dynamic image** representing the person’s age group

---

## 🚀 Features

✅ Input validation (no empty or future years)  
✅ Gender selection via radio buttons  
✅ Dynamic image rendering based on **age group** and **gender**  
✅ Age groups: **Child**, **Teenager**, **Adult**, **Senior**  
✅ Clean, responsive interface  

---

## 🛠️ Technologies Used

- **HTML5** → Page structure  
- **CSS3** → Styling and layout  
- **JavaScript (Vanilla JS)** → Logic and interactivity  

---

## 📂 Project Structure

age-verifier2/
│
├── index.html # Main HTML file
├── style.css # Styling file
├── script.js # Age & gender detection logic
└── images/ # Age + gender illustrations
├── babyboy.png
├── babygirl.png
├── teenBoy.png
├── teenGirl.png
├── YoungMan.png
├── YoungWoman.png
├── oldMan.png
└── OldLady.png

yaml
Copy code

---

## 💻 How to Use

1. Clone or download the repository  
   ```bash
   git clone https://github.com/Max-Mendes91/age-verifier2.git
Open index.html in your browser.

Enter your birth year, select gender, and click Verify.

The app will display your detected age group, gender, and image.

🎯 Main Code Example
JavaScript Logic (script.js)

javascript
Copy code
function verify() {
  var date = new Date();
  var year = date.getFullYear();
  var fyear = document.getElementById("textyear");
  var res = document.querySelector("div#res");

  if (fyear.value.length === 0 || Number(fyear.value) > year) {
    window.alert("[ERROR] Verify input data and try again!");
  } else {
    var fsex = document.getElementsByName("radsex");
    var age = year - Number(fyear.value);
    var gender = "";
    var img = document.createElement("img");
    img.setAttribute("id", "picture");

    if (fsex[0].checked) {
      gender = "Man";
      if (age < 10) {
        img.setAttribute("src", "images/babyboy.png");
      } else if (age < 21) {
        img.setAttribute("src", "images/teenBoy.png");
      } else if (age < 50) {
        img.setAttribute("src", "images/YoungMan.png");
      } else {
        img.setAttribute("src", "images/oldMan.png");
      }
    } else if (fsex[1].checked) {
      gender = "Woman";
      if (age < 10) {
        img.setAttribute("src", "images/babygirl.png");
      } else if (age < 21) {
        img.setAttribute("src", "images/teenGirl.png");
      } else if (age < 50) {
        img.setAttribute("src", "images/YoungWoman.png");
      } else {
        img.setAttribute("src", "images/OldLady.png");
      }
    }

    res.innerHTML = "";
    res.style.textAlign = "center";
    res.appendChild(img);
    res.innerHTML += `<p>Detected ${gender} with ${age} years.</p>`;
  }
}
🎓 Concepts Learned
DOM Manipulation → Selecting and modifying HTML elements dynamically

Event Handling → Running functions on button clicks

Input Validation → Preventing invalid user input

Conditional Logic → Using if-else statements to categorize data

Dynamic Element Creation → Adding images to the DOM with JavaScript

🌟 Possible Future Improvements
Add more detailed age categories (e.g., “Young Adult”, “Middle Age”)

Improve mobile responsiveness with CSS media queries

Allow users to upload their own picture instead of using presets

Add animations or transitions when displaying images

Store last detected results in localStorage

🤝 Contributing
Suggestions are welcome!
To contribute:

Fork this repo

Create a new branch (git checkout -b feature/my-feature)

Commit changes (git commit -m 'Add new feature')

Push to your branch (git push origin feature/my-feature)

Open a Pull Request

📝 License
This project is licensed under the MIT License.

👨‍💻 Author
Max Mendes – Learning Developer

GitHub: @Max-Mendes91

LinkedIn: https://www.linkedin.com/in/maximino-mendes-069028380/

⭐ If you liked this project, don’t forget to star the repo!
