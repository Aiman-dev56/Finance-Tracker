var name = "World";

console.log("Hello, " + name + "!");

let greeting = `Hello, ${name}!`;

console.log(greeting);

const settings = {
  theme: "dark",
  language: "en",
  notifications: true,
};

let { theme, language, notifications } = settings;

console.log(
  `Theme: ${theme}, Language: ${language}, Notifications: ${notifications}`,
);

let numbers = [1, 2, 3, 4, 5];

let [first, second, ...rest] = numbers;

console.log(`First: ${first}, Second: ${second}, Rest: ${rest}`);

function add(a, b) {
  return a + b;
}

console.log(`Sum: ${add(5, 10)}`);

let multiply = (a, b) => a * b;

console.log(`Product: ${multiply(5, 10)}`);

class Person {
  constructor(name) {
    this.name = name;
  }

  greet() {
    return `Hello, my name is ${this.name}.`;
  }
}

let person = new Person("Alice");
console.log(person.greet());

const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Promise resolved!");
  }, 1000);
});

promise.then((message) => {
  console.log(message);
});

var asyncFunction = async () => {
  let result = await promise;
  console.log(result);
};

asyncFunction();

const fs = require("fs");

fs.readFile("example.txt", "utf8", (err, data) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log(data);
});

var http = require("http");

var server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Hello, World!\n");
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000/");
});

const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello, Express!");
});

app.listen(3001, () => {
  console.log("Express server running at http://localhost:3001/");
});

let array = [1, 2, 3, 4, 5];

let squaredArray = array.map((num) => num * num);

console.log(`Squared Array: ${squaredArray}`);

let filteredArray = array.filter((num) => num % 2 === 0);

console.log(`Filtered Array (Even Numbers): ${filteredArray}`);

let sumOfArray = array.reduce((acc, num) => acc + num, 0);

console.log(`Sum of Array: ${sumOfArray}`);

let uniqueArray = [...new Set([1, 2, 2, 3, 4, 4, 5])];

console.log(`Unique Array: ${uniqueArray}`);

let date = new Date();

console.log(`Current Date and Time: ${date.toString()}`);

let formattedDate = date.toISOString();

console.log(`Formatted Date (ISO): ${formattedDate}`);

let regex = /hello/i;

console.log(`Regex Test for 'hello': ${regex.test("Hello, World!")}`);

let jsonString = '{"name": "Alice", "age": 30}';

let jsonObject = JSON.parse(jsonString);

console.log(
  `Parsed JSON Object: Name - ${jsonObject.name}, Age - ${jsonObject.age}`,
);

let newJsonString = JSON.stringify(jsonObject);

console.log(`Stringified JSON: ${newJsonString}`);

let set = new Set([1, 2, 3, 4, 5]);

set.add(6);
set.delete(3);

console.log(`Set Contents: ${[...set]}`);

let map = new Map();

map.set("name", "Alice");
map.set("age", 30);

console.log(`Map Contents: Name - ${map.get("name")}, Age - ${map.get("age")}`);

let weakSet = new WeakSet();

let obj1 = {};
let obj2 = {};

weakSet.add(obj1);
weakSet.add(obj2);

console.log(`WeakSet has obj1: ${weakSet.has(obj1)}`);
console.log(`WeakSet has obj2: ${weakSet.has(obj2)}`);

let weakMap = new WeakMap();

weakMap.set(obj1, "Object 1");
weakMap.set(obj2, "Object 2");

console.log(`WeakMap has obj1: ${weakMap.has(obj1)}`);
console.log(`WeakMap has obj2: ${weakMap.has(obj2)}`);

const crypto = require("crypto");

let hash = crypto.createHash("sha256").update("Hello, World!").digest("hex");

console.log(`SHA-256 Hash: ${hash}`);

const os = require("os");

console.log(`Operating System: ${os.type()}`);

console.log(`Platform: ${os.platform()}`);

let cpuInfo = os.cpus();

console.log(`CPU Info: ${JSON.stringify(cpuInfo)}`);
let memoryInfo = os.totalmem();

console.log(`Total Memory: ${memoryInfo} bytes`);

let freeMemory = os.freemem();

console.log(`Free Memory: ${freeMemory} bytes`);

let uptime = os.uptime();

console.log(`System Uptime: ${uptime} seconds`);
var path = require("path");

let filePath = path.join(__dirname, "example.txt");

console.log(`File Path: ${filePath}`);

let fileName = path.basename(filePath);

console.log(`File Name: ${fileName}`);

let fileExtension = path.extname(filePath);

console.log(`File Extension: ${fileExtension}`);

let dirName = path.dirname(filePath);

console.log(`Directory Name: ${dirName}`);

let normalizedPath = path.normalize(filePath);

console.log(`Normalized Path: ${normalizedPath}`);

let relativePath = path.relative(dirName, filePath);

console.log(`Relative Path: ${relativePath}`);

let absolutePath = path.resolve(filePath);

console.log(`Absolute Path: ${absolutePath}`);

let isAbsolutePath = path.isAbsolute(filePath);

console.log(`Is Absolute Path: ${isAbsolutePath}`);

let parsedPath = path.parse(filePath);

console.log(`Parsed Path: ${JSON.stringify(parsedPath)}`);

let joinedPath = path.join(dirName, "subdir", "file.txt");

console.log(`Joined Path: ${joinedPath}`);

let pathSegments = filePath.split(path.sep);

console.log(`Path Segments: ${pathSegments}`);

let pathToString = pathSegments.join(path.sep);

console.log(`Path to String: ${pathToString}`);

let pathWithQuery = path.join(filePath, "?query=param");

console.log(`Path with Query: ${pathWithQuery}`);

let pathWithHash = path.join(filePath, "#hash");

console.log(`Path with Hash: ${pathWithHash}`);

let pathWithBoth = path.join(filePath, "?query=param#hash");

console.log(`Path with Both Query and Hash: ${pathWithBoth}`);

let pathWithTrailingSlash = path.join(filePath, "/");

console.log(`Path with Trailing Slash: ${pathWithTrailingSlash}`);

let pathWithLeadingSlash = path.join("/", filePath);

console.log(`Path with Leading Slash: ${pathWithLeadingSlash}`);

let pathWithMultipleSlashes = path.join(filePath, "///subdir///file.txt");

console.log(`Path with Multiple Slashes: ${pathWithMultipleSlashes}`);

let pathWithDot = path.join(filePath, "./subdir/file.txt");

console.log(`Path with Dot: ${pathWithDot}`);

let pathWithDoubleDot = path.join(filePath, "../subdir/file.txt");

console.log(`Path with Double Dot: ${pathWithDoubleDot}`);

let pathWithMixedSlashes = path.join(filePath, "subdir\\file.txt");

console.log(`Path with Mixed Slashes: ${pathWithMixedSlashes}`);

let pathWithSpaces = path.join(filePath, "sub dir/file.txt");

console.log(`Path with Spaces: ${pathWithSpaces}`);
