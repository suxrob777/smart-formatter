var email = prompt("email yoki nomer yoz:")

var number = email.slice(0, 4) + " " + "(" + email.slice(4, 6) + ")" + " " + email.slice(6, 9) + " " + email.slice(9, 11) + " " + email.slice(11, 13)

var gmail = email + "@gmail.com"

 if (email.slice(4, 6) == "91" || email.slice(4, 6) == "90") {
    console.log(number + " " + "Beeline");
} else if (email.slice(4, 6) == "93" || email.slice(4, 6) == "94") {
    console.log(number + " " + "Ucell");
} else if (email.slice(4, 6) == "95" || email.slice(4, 6) == "99") {
    console.log(number + " " + "Mobiuz");
} else if (email.slice(4, 6) == "88" || email.slice(4, 6) == "97") {
    console.log(number + " " + "UzMobile");
} else if (email.slice(4, 6) == "33") {
    console.log(number + " " + "Humans");
} else {
  console.log(gmail);
}