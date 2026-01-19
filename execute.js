const { DateTime } = require("luxon");

module.exports = (req, res) => {
  const args = req.body.arguments.execute.inArguments[0];
  const country = args.Country;

  const timezones = {
    Germany: "Europe/Berlin",
    France: "Europe/Paris",
    Spain: "Europe/Madrid"
  };

  const zone = timezones[country] || "UTC";
  const now = DateTime.now().setZone(zone);

  const START = 9;
  const END = 18;

  let allowedToSend = now.hour >= START && now.hour < END;
  let nextSendTime = null;

  if (!allowedToSend) {
    if (now.hour < START) {
      nextSendTime = now.set({ hour: START, minute: 0 }).toISO();
    } else {
      nextSendTime = now.plus({ days: 1 }).set({ hour: START, minute: 0 }).toISO();
    }
  }

  res.json({
    allowedToSend,
    nextSendTime
  });
};
