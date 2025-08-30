function is_valid_hex_code(hex) {
  const regex = /^#([0-9A-Fa-f]{6})$/
  if (regex.test(hex)) {
    console.log ("true");
  } else {
    console.log ("false");
  }
}
console.log("working test")
is_valid_hex_code("#CD5C5C")
is_valid_hex_code("#201414")
is_valid_hex_code("#866f6f")
is_valid_hex_code("#CD5C5CCC")