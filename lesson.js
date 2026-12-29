(() => {
  const lessons = {
    digital: {
      number:"001", path:"PATH 01 / DIGITAL FOUNDATIONS", level:"START HERE / BEGINNER",
      title:"What is a computer, really?",
      summary:"A computer is a machine that takes information, follows instructions and produces a result. Let's break that simple idea into pieces.",
      blocks:[
        ["THE CORE IDEA","A computer is an electronic machine that works with information. It accepts input, processes that input using instructions, can store information, and gives us output. This is often called the input–process–output cycle."],
        ["CONNECT IT TO REAL LIFE","Think about a calculator. You enter 24 × 3 (input). Its processor follows the multiplication instruction (process). It displays 72 (output). A computer does the same kind of work at a much larger scale, with many different kinds of information."],
        ["THE FOUR BUILDING BLOCKS","Input: information we give the computer, such as a keyboard press. Processing: work performed according to instructions. Storage: information kept for later. Output: the result shown or produced, such as text on a screen."]
      ],
      example:"When you open a photo, your device reads stored image data, processes it and displays the picture on the screen.",
      notes:["A computer works with data and instructions.","Hardware is the physical part; software is the set of instructions and programs.","Input → Process → Output is a useful basic model.","Storage keeps data available for future use."],
      question:"Which part of the cycle describes the computer following instructions and working on the data?",
      options:["Input","Processing","Output"],answer:1,why:"Processing is the work the computer performs on the input by following instructions."
    },
    web:{
      number:"002",path:"PATH 02 / HOW THE WEB WORKS",level:"START HERE / BEGINNER",
      title:"What happens when you open a website?",
      summary:"A website is not magically stored inside your screen. Your browser requests files from another computer, receives them and turns them into the page you see.",
      blocks:[
        ["THE CORE IDEA","A browser is an app that requests and displays web pages. A web server is a computer or service that stores website files and responds to requests. The internet connects devices so those requests and responses can travel."],
        ["CONNECT IT TO REAL LIFE","Imagine ordering a book from a library. You ask for a title, the library finds it and gives it to you. In a similar way, your browser asks a server for a website, and the server sends the files needed to display it."],
        ["THE BASIC JOURNEY","You enter a web address. The browser finds the right server, sends a request, receives a response and displays the page. The response may include HTML for structure, CSS for appearance and JavaScript for behaviour."]
      ],
      example:"When you visit a page on NextDev, your browser requests its files. The server sends them, and your browser assembles the page on your device.",
      notes:["Browser: the app used to access websites.","Server: a computer/service that responds to requests.","HTML gives a page structure; CSS styles it; JavaScript adds behaviour.","The internet is the network that carries the communication."],
      question:"Which technology mainly describes the structure and meaning of a web page?",
      options:["HTML","CSS","JavaScript"],answer:0,why:"HTML describes the structure and meaning of the content. CSS styles it; JavaScript adds behaviour."
    },
    logic:{
      number:"003",path:"PATH 03 / LOGIC & PROGRAMMING",level:"START HERE / BEGINNER",
      title:"Think in steps: what is an algorithm?",
      summary:"Before writing code, learn to describe a solution clearly. An algorithm is a finite, ordered set of steps for solving a problem.",
      blocks:[
        ["THE CORE IDEA","An algorithm is a clear sequence of instructions that takes you from a problem to a result. It should be understandable, ordered and finite: it must eventually finish."],
        ["CONNECT IT TO REAL LIFE","A recipe is an everyday algorithm. Gather ingredients, mix them, heat the mixture and serve. If the steps are missing or out of order, the result may not work as expected."],
        ["FROM IDEA TO CODE","Suppose you need to decide whether a number is even. First, take the number. Next, divide it by 2 and check the remainder. If the remainder is 0, report 'even'; otherwise, report 'odd'. This is logic before it becomes code."]
      ],
      example:"A navigation app follows a planned sequence of steps to find a route. Programming uses the same habit: define the goal, split it into steps, then test the result.",
      notes:["An algorithm is a step-by-step solution.","Instructions must be clear and in a sensible order.","A good algorithm reaches an end.","Pseudocode lets us describe logic without choosing a programming language."],
      question:"Which quality means an algorithm must eventually stop instead of running forever?",
      options:["Finite","Colourful","Expensive"],answer:0,why:"Finite means the algorithm has a limited number of steps and eventually ends."
    },
    ai:{
      number:"004",path:"PATH 04 / AI, EXPLAINED SIMPLY",level:"START HERE / BEGINNER",
      title:"What does artificial intelligence mean?",
      summary:"Artificial intelligence is a broad field focused on building computer systems that perform tasks associated with abilities such as recognising patterns, understanding language or making predictions.",
      blocks:[
        ["THE CORE IDEA","AI is not a human mind inside a computer. It is a collection of methods that allow computer systems to perform particular tasks using rules, data and learned patterns. Different AI systems work in different ways."],
        ["CONNECT IT TO REAL LIFE","A spam filter can learn patterns commonly found in unwanted messages. When a new email arrives, it estimates whether the message resembles spam. It can be useful, but it can also make mistakes."],
        ["A SIMPLE MODEL","Many machine-learning systems are trained using examples. During training, a model adjusts its internal parameters to capture patterns in those examples. Later, it uses the patterns to produce an output for new input."]
      ],
      example:"A photo app may identify that an image contains a dog. It is matching patterns learned from data; it does not understand the photo exactly as a person does.",
      notes:["AI is a broad field, not one single app or robot.","Machine learning is one approach within AI.","AI outputs can be incorrect or incomplete.","Check important claims instead of trusting an answer automatically."],
      question:"What is machine learning commonly based on?",
      options:["Learning patterns from data","Reading a person's mind","Always knowing the truth"],answer:0,why:"Machine-learning systems use data to learn patterns. Their outputs can still be wrong."
    },
    office:{
      number:"005",path:"PATH 05 / EVERYDAY PRODUCTIVITY",level:"START HERE / BEGINNER",
      title:"Why do we use spreadsheets?",
      summary:"A spreadsheet is a grid that helps us organise information, perform calculations and notice patterns in data.",
      blocks:[
        ["THE CORE IDEA","A spreadsheet is made of rows and columns. Their intersections are called cells. Each cell can contain text, a number, a date or a formula. Formulas can calculate results from other cells."],
        ["CONNECT IT TO REAL LIFE","Imagine keeping track of books in a small library. You could record each book's title, author and availability in rows. A spreadsheet keeps that information organised and makes it easier to sort, search and calculate."],
        ["THE FIRST FORMULA","A formula usually begins with an equals sign. For example, =A1+B1 adds the values stored in cells A1 and B1. If either value changes, the calculated result can update automatically."]
      ],
      example:"A class marks sheet can store student names in one column and marks in another. A formula can calculate totals or averages without repeating the arithmetic manually.",
      notes:["Rows run horizontally; columns run vertically.","A cell is identified by its column letter and row number, such as B3.","Formulas usually begin with =.","A spreadsheet is useful for organising and analysing information."],
      question:"What is the cell address at the intersection of column C and row 4?",
      options:["4C","C4","C-4"],answer:1,why:"Spreadsheet cell addresses use the column letter first and the row number second: C4."
    },
    creative:{
      number:"006",path:"PATH 06 / CREATIVE TECHNOLOGY",level:"START HERE / BEGINNER",
      title:"How does design guide attention?",
      summary:"Good design is not only decoration. It organises information so people can understand what matters and what to do next.",
      blocks:[
        ["THE CORE IDEA","Visual hierarchy is the arrangement of elements to show their relative importance. Size, contrast, spacing, position and typography help guide a viewer through information."],
        ["CONNECT IT TO REAL LIFE","Look at a road sign. The most important instruction is made easy to notice quickly. A clear heading, readable text and strong contrast help people understand it without studying every detail."],
        ["A SIMPLE DESIGN TEST","When creating a page, decide what the viewer should notice first, second and third. Make the most important element clear, group related information and leave enough space so the layout can breathe."]
      ],
      example:"On a learning page, the lesson title should be easy to spot, the explanation should be comfortable to read, and the practice task should be easy to find.",
      notes:["Visual hierarchy shows what is most important.","Contrast helps elements stand apart.","Consistent spacing makes layouts easier to scan.","Design should support understanding, not compete with it."],
      question:"Which design principle helps a heading stand out from surrounding body text?",
      options:["Contrast","Random placement","Making everything identical"],answer:0,why:"Contrast creates a visible difference in importance, helping the heading stand out."
    }
  };
  const params=new URLSearchParams(window.location.search);
  const key=params.get("path")||"digital";
  const lesson=lessons[key]||lessons.digital;
  const set=(id,value)=>{const el=document.getElementById(id);if(el)el.textContent=value;};
  set("lessonNumber",lesson.number);set("lessonPath",lesson.path);set("lessonTitle",lesson.title);set("lessonSummary",lesson.summary);set("lessonLevel",lesson.level);
  document.title=lesson.title+" — NextDev Learn";
  const content=document.getElementById("lessonContent");
  const blocks=lesson.blocks.map((b,i)=>'<section class="lesson-block"><span>0'+(i+1)+' / '+b[0]+'</span><h2>'+b[0].toLowerCase().replace(/^./,c=>c.toUpperCase())+'</h2><p>'+b[1]+'</p></section>').join("");
  const notes='<section class="lesson-block"><span>QUICK REFERENCE</span><h2>Keep these notes.</h2><div class="lesson-note"><b>KEY POINTS</b><ul>'+lesson.notes.map(n=>'<li>'+n+'</li>').join("")+'</ul></div><div class="lesson-example"><strong>REAL-WORLD CONNECTION</strong>'+lesson.example+'</div></section>';
  const quiz='<section class="lesson-quiz"><span class="lesson-aside-label">CHECK YOUR UNDERSTANDING</span><h2>Quick practice</h2><p>'+lesson.question+'</p><form id="lessonQuiz"><fieldset>'+lesson.options.map((o,i)=>'<label><input type="radio" name="answer" value="'+i+'"><span>'+o+'</span></label>').join("")+'</fieldset><button type="submit">CHECK ANSWER ↗</button></form><p class="quiz-feedback" id="quizFeedback" aria-live="polite"></p></section>';
  content.innerHTML=blocks+notes+quiz;
  document.getElementById("lessonQuiz").addEventListener("submit",event=>{
    event.preventDefault();
    const selected=content.querySelector('input[name="answer"]:checked');
    const feedback=document.getElementById("quizFeedback");
    if(!selected){feedback.textContent="Choose an answer first, then check it.";return;}
    feedback.textContent=Number(selected.value)===lesson.answer?"That's right. "+lesson.why:"Not quite. "+lesson.why;
  });
})();