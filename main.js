//============================================ Q 1
function CurrentPath() {
  console.log({
    File: __filename,
    Dir: __dirname
  });
}

CurrentPath();
 
// //============================================= Q 2

const path = require("path");

function FileName(filePath) {
  return path.basename(filePath);
}

console.log(FileName("/user/files/report.pdf"));

// //============================================= Q 3


function Path(obj) {
  return path.join(obj.dir, obj.name + obj.ext);
}

console.log(
  Path({ dir: "/file", name: "main", ext: ".js" })
);

// //=============================================== Q 4



function FileExtension(filePath) {
  return path.extname(filePath);
}

console.log(FileExtension("/route/assignment2.md")); 

// //================================================ Q 5



function parseFile(filePath) {
  const parsed = path.parse(filePath);
  return {
    Name: parsed.name,
    Ext: parsed.ext
  };
}

console.log(parseFile("/home/app/main.js"))

// //================================================= Q 6


function isAbsolutePath(filePath) {
  return path.isAbsolute(filePath);
}

console.log(isAbsolutePath("/home/user/file.txt")); 
console.log(isAbsolutePath("docs/file.txt"));      

// //================================================= Q 7


function joinSegments(...segments) {
  return path.join(...segments);
}

console.log(joinSegments("src", "components", "App.js"));
console.log(joinSegments("/usr", "local", "bin"));

// //=================================================== Q 8


function resolvePath(relativePath) {
  return path.resolve(relativePath);
}

console.log(resolvePath("./index.js"));

// //=====================================================  Q 9 


function joinTwoPaths(path1, path2) {
  return path.join(path1, path2);
}

console.log(joinTwoPaths("/folder1", "folder2/file.txt"));

// //====================================================== Q 10

// const fs = require("fs").promises;

// async function deleteFile(filePath) {
//   try {
//     await fs.unlink(filePath);  
//     console.log(`The ${filePath.split("/").pop()} is deleted.`);
//   } catch (err) {
//     console.log("Error deleting file:", err);
//   }
// }

// deleteFile("/path/to/file.txt");

// //======================================================= Q  11



const fs = require("fs");

function createFolder(folderPath) {
  try {
    fs.mkdirSync(folderPath, { recursive: true });
    console.log("Success");
  } catch (err) {
    console.log("Error creating folder:", err);
  }
}

createFolder("./myFolder");


// //======================================================Q 12


const events = {};

function on(eventName, callback) {
  events[eventName] = callback;
}

function emit(eventName) {
  if (events[eventName]) {
    events[eventName]();
  }
}

on("start", () => {
  console.log("Welcome event triggered!");
});

emit("start");

//======================================================== Q 13

const event = {};

function on(eventName, callback) {
  events[eventName] = callback;
}
function emit(eventName, data) {
  if (events[eventName]) {
    events[eventName](data);
  }
}

on("login", (username) => {
  console.log(`User logged in: ${username}`);
});

emit("login", "Ahmed");

//====================================================== Q 14




function readFileSyncExample(filePath) {
  try {
    
    const data = fs.readFileSync(filePath, "utf8");
    console.log("the file content =>", `"${data}"`);
  } catch (err) {
    console.log("Error reading file:", err);
  }
}

readFileSyncExample("./notes.txt");

//======================================================= Q 15


function writeFileAsync(path, content) {
  fs.writeFile(path, content, "utf8", (err) => {
    if (err) {
      console.log("Error writing file:", err);
    } else {
      console.log("File written successfully!");
    }
  });
}
writeFileAsync("./async.txt", "Async save");
//======================================================== Q 16

// 
function checkIfExists(path) {
  const exists = fs.existsSync(path);
  console.log(exists);
}

checkIfExists("./notes.txt");

//======================================================== q 17

const os = require("os");

function getOS() {
  return {
    Platform: os.platform(),
    Arch: os.arch()
  };
}

console.log(getOS());





