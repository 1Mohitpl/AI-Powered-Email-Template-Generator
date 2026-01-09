const {generateEmailTemplate} = require ("../services/emailService.js");

const generateEmail = async (req, res) => {
  try {
    const { purpose, recipient_name, tone } = req.body;

    if (!purpose || !recipient_name || !tone) {
      return res.status(400).json({
        error: "purpose, recipient_name and tone are required"
      });
    }

    const result = await generateEmailTemplate({
      purpose,
      recipient_name,
      tone
    });

    res.status(200).json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Failed to generate email template"
    });
  }
};

module.exports =  {
  generateEmail
}