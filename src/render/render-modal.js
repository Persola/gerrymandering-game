export default ($, option) => {
  if (!(typeof option.open) === "boolean") {
    throw new Error("Invalid modal rendering option");
  }

  $('#modal').style.visibility = option.open ? 'visible' : 'hidden';
  $('#modalOverlay').style.visibility = option.open ? 'visible' : 'hidden';
};
