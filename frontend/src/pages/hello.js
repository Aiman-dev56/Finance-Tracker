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
