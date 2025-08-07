"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function handleUnion(value) {
    if (typeof value === "string") {
        console.log(`${value.length} ký tự`);
    }
    else if (typeof value === "number") {
        if (value % 2 === 0) {
            console.log("Đây là số chẵn");
        }
        else {
            console.log("Đây là số lẻ");
        }
    }
}
handleUnion("ThanDang"); // output: 8 ký tự
handleUnion(20); // output: Đây là số chẵn
handleUnion(13); // output: Đây là số lẻ
