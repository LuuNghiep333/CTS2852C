# Project Requirements
1. Create 2 functional websites using JavaScript. Be creative with your website's visual appeal and purpose

# Note for Project "Dino Game"
The JavaScript code contained in the dinoGame folder (including files in the Settings folder) can only function when users activate the Live Server extension provided by Visual Studio Code. If users expect to open dinoGame.html locally, it will load the HTML and CSS files only.
<img width="975" height="500" alt="image" src="https://github.com/user-attachments/assets/d7a41e41-975f-4b7b-9860-67641406352f" />
<img width="975" height="474" alt="image" src="https://github.com/user-attachments/assets/7034fe98-32d3-444c-b6b3-81631bbf7da4" />

The console will display errors: "Access to script at 'file:///C:/Users/(Your-UserName)/Downloads/dinoGame/gameFunction.js' from origin 'null' has been blocked by CORS policy: Cross-origin requests are only supported for protocol schemes: http, data, isolated-app, chrome-extension, chrome, https, chrome-untrusted." This error occurs because the browser cannot recognize JavaScript files. This issue usually happens when HTML editors add external scripts inside the <head> tag. For example, in dinoGame.html, the external script is on line 6.
<img width="975" height="523" alt="image" src="https://github.com/user-attachments/assets/0b787ee7-1b9b-45fe-a794-8b1b33642f16" />

The most practical solution is to relocate external scripts inside the <body> tag so that scripts can load after the content of the HTML. However, not all JavaScript files can be applied using the same method. For instance, in dinoGame.html, after moving the <script> tag to line 17. This issue will also happen in other browsers, for example, in Microsoft Edge.
<img width="975" height="524" alt="image" src="https://github.com/user-attachments/assets/cabe0dd3-7f9e-45c5-bf07-b98824c7b792" />
