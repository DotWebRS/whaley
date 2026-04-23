/*const extractedTexts = {};
const textTags = ["p", "span", "a"];
const titleTags = ["h1", "h2", "h3", "h4", "h5", "h6"];
let textNum = 0;
let titleNum = 0;
function extractTexts(element){
    const children = element.children;
    for(const child of children){
        if(textTags.includes(child.tagName.toLowerCase()) && child.textContent.trim() != "" && !Object.values(extractedTexts).includes(child.textContent.trim())){
            textNum++;
            const key = "text" + textNum;
            const text = child.textContent.trim();
            extractedTexts[key] = text;
        }else if(titleTags.includes(child.tagName.toLowerCase()) && child.textContent.trim() != "" && !Object.values(extractedTexts).includes(child.textContent.trim())){
            titleNum++;
            const key = "title" + titleNum;
            const text = child.textContent.trim();
            extractedTexts[key] = text;
        }
        extractTexts(child);
    }
    console.log(extractedTexts);
}

extractTexts(document.body);*/



const extractedTexts = {};
const textTags = ["p", "span", "a"];
const titleTags = ["h1", "h2", "h3", "h4", "h5", "h6"];
let textNum = 0;
let titleNum = 0;
function extractTexts(element){
    const children = element.children;
    for(const child of children){
        if(textTags.includes(child.tagName.toLowerCase()) && child.textContent.trim() != "" && !Object.values(extractedTexts).map(obj => obj.en).includes(child.textContent.trim())){
            textNum++;
            const key = "text" + textNum;
            const text = child.textContent.trim();
            extractedTexts[key] = { en: text, de: "" };
        }else if(titleTags.includes(child.tagName.toLowerCase()) && child.textContent.trim() != "" && !Object.values(extractedTexts).map(obj => obj.en).includes(child.textContent.trim())){
            titleNum++;
            const key = "title" + titleNum;
            const text = child.textContent.trim();
            extractedTexts[key] = { en: text, de: "" };
        }
        extractTexts(child);
    }
    console.log(extractedTexts);
}

extractTexts(document.body);




