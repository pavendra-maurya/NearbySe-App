const fs = require('fs');
const generatedDir = 'D:\\Project\\Nearbyse\\android\\app\\build\\generated';
const intermediatesDir = 'D:\\Project\\Nearbyse\\android\\app\\build\\intermediates';

const output = 'D:\\Project\\Nearbyse\\android\\app\\build\\outputs';

const tmp = 'D:\\Project\\Nearbyse\\android\\app\\build\\tmp';

try {
    fs.rmdirSync(generatedDir, { recursive: true });

    console.log(`${generatedDir} is deleted!`);
} catch (err) {
    console.error(`Error while deleting ${generatedDir}.`);
}

try {
    fs.rmdirSync(intermediatesDir, { recursive: true });

    console.log(`${intermediatesDir} is deleted!`);
} catch (err) {
    console.error(`Error while deleting ${intermediatesDir}.`);
}


try {
    fs.rmdirSync(output, { recursive: true });

    console.log(`${output} is deleted!`);
} catch (err) {
    console.error(`Error while deleting ${output}.`);
}

try {
    fs.rmdirSync(tmp, { recursive: true });

    console.log(`${tmp} is deleted!`);
} catch (err) {
    console.error(`Error while deleting ${tmp}.`);
}



