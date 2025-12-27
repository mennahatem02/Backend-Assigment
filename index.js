const fs = require('fs');
const path = require('path');

const dataDir  = path.join(__dirname, 'Data');
const infoPath = path.join(dataDir, "info.txt");
const backupPath = path.join(dataDir, "backup.txt");

const isFileExist =fs.existsSync(infoPath);
const isDirExist = fs.existsSync(dataDir);
const isBackupExist = fs.existsSync(backupPath);

if(!isDirExist){
    fs.mkdirSync(dataDir);
}

if(isFileExist){
const infoFile = fs.readFileSync(infoPath , "utf-8")
console.log(infoFile);
}else{
   fs.writeFileSync(infoPath , `
Name: Alex Morgan
Date: 2025-03-12
Email: Alex@gmail.com
`);
}

fs.appendFileSync(
  infoPath,
  "Assignment: Node.js Fundamentals\n"
);


fs.copyFileSync(infoPath, backupPath);

if(isBackupExist){
fs.unlinkSync(backupPath);
}
