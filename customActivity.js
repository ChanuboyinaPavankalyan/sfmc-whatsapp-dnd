var connection = new Postmonger.Session();
var payload = {};

connection.on("initActivity", function (data) {
  payload = data;

  payload.arguments.execute.inArguments = [
    {
      ContactKey: "{{Contact.Key}}",
      Country: "{{EntrySource.Country}}"
    }
  ];

  payload.metaData.isConfigured = true;
});

connection.on("clickedNext", function () {
  connection.trigger("updateActivity", payload);
});
connection.trigger("ready");
