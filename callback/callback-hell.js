/*⚡ What is Callback Hell?
Callback hell happens when you have too many callbacks inside callbacks — code looks like a "pyramid of doom" 😅 and becomes very hard to read/debug.


🧩 Example of Callback Hell
Imagine you need to:
Register a user
Get their profile data
Send them an email
Log the result
Using callbacks, it might look like this:


function registerUser(callback) {
    setTimeout(() => {
        console.log("User registered");
        callback();
    }, 1000);
}

function getUserProfile(callback) {
    setTimeout(() => {
        console.log("Got user profile");
        callback();
    }, 1000);
}

function sendEmail(callback) {
    setTimeout(() => {
        console.log("Email sent");
        callback();
    }, 1000);
}

function logResult() {
    console.log("All tasks done!");
}

// Nested callbacks (callback hell)
registerUser(() => {
    getUserProfile(() => {
        sendEmail(() => {
            logResult();
        });
    });
});

🔎 Output:
User registered
Got user profile
Email sent
All tasks done!


But notice the indentation → gets deeper and uglier as tasks increase. That’s callback hell.



🔥 Why is it a problem?
Hard to read
Hard to debug
Hard to handle errors
Doesn’t scale well for real-world apps


✅ Solution
Use Promises
Or even better: async/await (much cleaner syntax).*/