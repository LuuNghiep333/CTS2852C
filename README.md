# Note for Project "Dino Game"
Important Notes: 
The JavaScript code contained in the dinoGame folder (including files in the folder Settings) can only function when users activate the extension Live Server provided by Visual Studio Code. If users expect to open dinoGame.html locally, it will load the HTML and CSS files only. dinoGame.html when opened locally in Chrome:
 


The console will display errors:
Access to script at 'file:///C:/Users/zhunt/Downloads/dinoGame/gameFunction.js' from origin 'null' has been blocked by CORS policy: Cross-origin requests are only supported for protocol schemes: http, data, isolated-app, chrome-extension, chrome, https, chrome-untrusted. This error occurs because the browser cannot recognize JavaScript files. This issue usually happens when HTML editors add external scripts inside the <head> tag. For example, in dinoGame.html, the external script is on line 6. 
 

The most practical solution is to relocate external scripts inside the <body> tag so that scripts can load after the content of the HTML. However, not all JavaScript files can be applied in the same method, for instance in this case. 


dinoGame.html after moving <script> tag into line 17
 
This issue will also happen in the other browser, for example, in Microsoft Edge.
