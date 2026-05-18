function palindrome(str) {
        var input = str.replace(/[^A-Za-z0-9]/g, '').toLowerCase();
    var reversed = input.split('').reverse().join('');
    if (input === reversed) {
        document.write("<div>" + str + " is a palindrome.</div>");
    }
    else {
        document.write("<div>" + str + " is not a palindrome.</div>");
    }
}
palindrome("madam");