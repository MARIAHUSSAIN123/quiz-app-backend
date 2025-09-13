const mongoose = require('mongoose');
require('dotenv').config();
const Question = require('./models/Question');

mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log("MongoDB connected"))
.catch(err => console.error(err));

const questions = [
    {q:'Q1. Which variable name is legal in JavaScript?', opts:['var _count;','var 99num;','var my-num;','var class;'], ans:0},
      {q:'Q2. What is the output of 5 + "5"?', opts:['10','"55"','Error','NaN'], ans:1},
      {q:'Q3. What will typeof NaN return?', opts:['"undefined"','"number"','"NaN"','"object"'], ans:1},
      {q:'Q4. Which operator has the highest precedence?', opts:['*','+','=','=='], ans:0},
      {q:'Q5. Fill in the blank: The operator used to check both value and type is ______.', opts:['==','===','!=','='], ans:1},
      {q:'Q6. True/False: if (0) will execute the block.', opts:['True','False'], ans:1},
      {q:'Q7. What is the output of: if ("0") { console.log("Yes"); } else { console.log("No"); }', opts:['Yes','No','Error','Undefined'], ans:0},
      {q:'Q8. Which loop guarantees at least one execution?', opts:['for','while','do…while','foreach'], ans:2},
      {q:'Q9. How many times will this loop run? for (let i = 0; i < 5; i++) { }', opts:['4','5','6','Infinite'], ans:1},
      {q:'Q10. Fill in the blank: To stop a loop immediately we use the ______ statement.', opts:['stop','return','break','continue'], ans:2},
      {q:'Q11. True/False: continue statement ends the loop completely.', opts:['True','False'], ans:1},
      {q:'Q12. What is the output of true && false || true?', opts:['true','false','null','undefined'], ans:0},
      {q:'Q13. Which operator in JS returns true only if both sides are true?', opts:['||','&&','??','=='], ans:1},
      {q:'Q14. What will Boolean("") return?', opts:['true','false','null','0'], ans:1},
      {q:'Q15. Fill in the blank: A loop inside another loop is called a ______ loop.', opts:['recursive','nested','infinite','block'], ans:1},

      // B. Arrays & Strings (Q16-Q25)
      {q:'Q16. Which method adds an element to the end of an array?', opts:['push()','pop()','shift()','slice()'], ans:0},
      {q:'Q17. What is the output of ["a","b"].length?', opts:['1','2','3','undefined'], ans:1},
      {q:'Q18. True/False: slice() changes the original array.', opts:['True','False'], ans:1},
      {q:'Q19. Which method removes the first element of an array?', opts:['shift()','unshift()','pop()','push()'], ans:0},
      {q:'Q20. Fill in the blank: To join two strings, we use the ______ method.', opts:['merge()','concat()','add()','join()'], ans:1},
      {q:'Q21. Which function converts string "123" into a number?', opts:['parseInt("123")','Number("123")','Both A and B','String("123")'], ans:2},
      {q:'Q22. What is the output of "Hello".charAt(1)?', opts:['H','e','l','o'], ans:1},
      {q:'Q23. Fill in the blank: To replace text inside a string we use ______ method.', opts:['replace()','substitute()','change()','splice()'], ans:0},
      {q:'Q24. True/False: Strings in JavaScript are mutable.', opts:['True','False'], ans:1},
      {q:'Q25. What is the output of "abc".toUpperCase()? ', opts:['abc','Abc','ABC','error'], ans:2},

      // C. Functions & Scope (Q26-Q35)
      {q:'Q26. Which keyword defines a function?', opts:['func','function','method','def'], ans:1},
      {q:'Q27. Fill in the blank: A function defined inside another is called a ______ function.', opts:['private','local','nested','block'], ans:2},
      {q:'Q28. True/False: Variables declared inside a function are global.', opts:['True','False'], ans:1},
      {q:'Q29. What will this code log? function test(a=5) { console.log(a); } test();', opts:['undefined','0','5','error'], ans:2},
      {q:'Q30. Which statement returns a value from a function?', opts:['break','return','exit','stop'], ans:1},
      {q:'Q31. True/False: JavaScript allows multiple return values.', opts:['True','False'], ans:1},
      {q:'Q32. What is the result? let x = 10; function foo() { let x = 20; return x; } console.log(foo());', opts:['10','20','undefined','error'], ans:1},
      {q:'Q33. Fill in the blank: If a variable is declared outside all functions, it is a ______ variable.', opts:['local','global','constant','block'], ans:1},
      {q:'Q34. What happens if a function is called before it is declared (using function declaration)?', opts:['Error','Works (hoisting)','Undefined','NaN'], ans:1},
      {q:'Q35. Which function converts decimal 4.9 to 5?', opts:['Math.floor(4.9)','Math.round(4.9)','Math.ceil(4.9)','Both B and C'], ans:2},

      // D. Events & Date/Time (Q36-Q50)
      {q:'Q36. Which event is triggered when a button is clicked?', opts:['onmouse','onclick','onhover','onchange'], ans:1},
      {q:'Q37. True/False: onmouseover fires when the mouse pointer enters an element.', opts:['True','False'], ans:0},
      {q:'Q38. Fill in the blank: To read a value from an input field, we use document.getElementById("id").______.', opts:['innerHTML','value','text','get'], ans:1},
      {q:'Q39. Which method sets text of a paragraph?', opts:['innerHTML','value','text()','write()'], ans:0},
      {q:'Q40. What will new Date().getFullYear() return?', opts:['Current year','Month','Day','Time'], ans:0},
      {q:'Q41. True/False: Months in JavaScript’s Date object start from 1.', opts:['True','False'], ans:1},
      {q:'Q42. Fill in the blank: setFullYear(2025) will change the ______ of the date object.', opts:['day','month','year','hour'], ans:2},
      {q:'Q43. What is the output of new Date("2025-09-07").getMonth()? ', opts:['8','9','7','0'], ans:0},
      {q:'Q44. Which event is triggered when text in a field is changed and focus leaves?', opts:['oninput','onchange','onblur','onclick'], ans:1},
      {q:'Q45. Fill in the blank: To run a function after a delay we use ______.', opts:['wait()','setTimeout()','delay()','setInterval()'], ans:1},
      {q:'Q46. True/False: setInterval runs the code once after the delay.', opts:['True','False'], ans:1},
      {q:'Q47. Which event fires when a form is submitted?', opts:['onsubmit','onchange','onclick','onload'], ans:0},
      {q:'Q48. Which statement is correct for stopping event bubbling?', opts:['event.stop()','event.stopPropagation()','stopEvent()','preventBubble()'], ans:1},
      {q:'Q49. Which property gives the current day of the week (0–6)?', opts:['getDay()','getDate()','getFullYear()','getWeek()'], ans:0},
      {q:'Q50. Fill in the blank: new Date().toLocaleTimeString() returns the ______.', opts:['full date','only time','timestamp','timezone'], ans:1},

      // E. DOM (Q51-Q70)
      {q:'Q51. Fill in the blank: To get element by id we use ______.', opts:['document.getId()','document.getElementById()','document.querySelectorAll()','document.innerHTML()'], ans:1},
      {q:'Q52. Which method selects all <p> tags?', opts:['document.getElementsByTagName("p")','document.getTag("p")','document.query("p")','document.select("p")'], ans:0},
      {q:'Q53. True/False: getElementsByTagName returns a live HTMLCollection.', opts:['True','False'], ans:0},
      {q:'Q54. Which property is used to change CSS of an element?', opts:['style','css','changeStyle','setCSS'], ans:0},
      {q:'Q55. What will document.querySelector("#demo") select?', opts:['All elements with id demo','First element with id demo','Elements with class demo','Error'], ans:1},
      {q:'Q56. Fill in the blank: To get the parent node of an element, we use ______.', opts:['parent()','parentNode','getParent()','ancestor()'], ans:1},
      {q:'Q57. Which method creates a new element?', opts:['createNode()','createElement()','newElement()','addElement()'], ans:1},
      {q:'Q58. True/False: appendChild() can only add text, not elements.', opts:['True','False'], ans:1},
      {q:'Q59. Which property gives all children of an element?', opts:['childNodes','children','getChilds','Both A and B'], ans:3},
      {q:'Q60. What will document.getElementById("x").innerText = "Hi"; do?', opts:['Add attribute','Change text','Change style','Delete element'], ans:1},
      {q:'Q61. Fill in the blank: To remove a child element we use ______.', opts:['deleteChild()','removeChild()','destroy()','removeNode()'], ans:1},
      {q:'Q62. Which DOM method replaces one child with another?', opts:['replaceChild()','changeChild()','swapChild()','newChild()'], ans:0},
      {q:'Q63. True/False: innerHTML can insert HTML tags inside an element.', opts:['True','False'], ans:0},
      {q:'Q64. Which method finds the first matching element?', opts:['querySelector()','querySelectorAll()','getElementsByClassName()','getElement()'], ans:0},
      {q:'Q65. Fill in the blank: classList.add("newClass") ______.', opts:['changes style','adds a class','deletes a class','replaces innerHTML'], ans:1},
      {q:'Q66. Which is faster: getElementById or querySelector (for id)?', opts:['querySelector','getElementById','both same','none'], ans:1},
      {q:'Q67. What does element.remove() do?', opts:['Removes the element itself','Removes children','Removes parent','Error'], ans:0},
      {q:'Q68. True/False: DOM treats everything in an HTML page as a node.', opts:['True','False'], ans:0},
      {q:'Q69. Which property can be used to access the first child element?', opts:['firstChild','firstElementChild','childFirst','firstNode'], ans:1},
      {q:'Q70. Fill in the blank: The root node of any HTML document is ______.', opts:['head','body','document','window'], ans:2}
    ];// ... yahan baki ke questions 6-70 same format me


async function seedDB() {
    await Question.deleteMany({}); // purane questions delete
    await Question.insertMany(questions);
    console.log("Questions seeded!");
    mongoose.disconnect();
}

seedDB();
