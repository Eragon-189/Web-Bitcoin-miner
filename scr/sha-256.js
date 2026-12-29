//------Spetial Hash Vals -------
h0 = 0x6a09e667
h1 = 0xbb67ae85
h2 = 0x3c6ef372
h3 = 0xa54ff53a
h4 = 0x510e527f
h5 = 0x9b05688c
h6 = 0x1f83d9ab
h7 = 0x5be0cd19
const k = [
    1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993,
    -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987,
    1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522,
    264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986,
    -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585,
    113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291,
    1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885,
    -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344,
    430227734, 506948616, 659060556, 883997877, 958139571, 1322822218,
    1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872,
    -1866530822, -1538233109, -1090935817, -965641998];



function SHA256(input) {
    let data = []
    let base = formBase(toBinary(input))
    let chunks = createChunks(base)
    for(let i = 0; i < chunks.length; i++){
        data[i] = createWords(chunks[i])
    }

}
function toBinary(text) {
  const te = new TextEncoder();
  return Array.from(te.encode(text), byte =>
    byte.toString(2).padStart(8, "0")
  ).join("");
}
function formBase(input) {
    let output = input

    output += "1"//apphend 1

    output = String(output).padEnd((Math.ceil(input.length/512)*512)-64, "0")//pad end to nearest multiple of 512 - 64

    return output + toBinary(String(input.length)).padStart(64, "0")//pad start of len and concatanate
}
function createWords(input) {
    let words = []

    for (let i = 0; i < 16; i++){
        words[i] = Number(String(input).substring(i*32,(i+1)*32))//assigns the 32 bits to the array words until there are no more
    }
    for (let i = 16; i < 64; i++){
        words[i] = 0
    }

    return words
}
function createChunks(input) {
    let chunks = []
    for (let i = 0; i < (input.length/512); i++){
        chunks[i] = String(input).substring(i*512,(i+1)*512)
    }
    return chunks
}
function rightShift(input, num) {
    if (num > input.length || num < 0) {
        throw new Error("invaide shift num")
    }
    return new Array(num).fill("0").join("") + input.substring(0, input.length - num)
}
function rotate(input, num) {
    if (num > input.length || num < 0 || num) {
        throw new Error("invaide rotate num")
    }
    return input.substring(input.length - num) + input.substring(0, input.length - num)
}
function XOR(input1, input2){
    let output = ""
    if (input1.length !== input2.length){
        throw new Error("invalid length")
    }
    for(let i = 0; i < input1.length; i++){
        if(input1[i] ^ input2[i]){
            output += "1"
        }else{
            output += "0"
        }
    }
    return output;
}