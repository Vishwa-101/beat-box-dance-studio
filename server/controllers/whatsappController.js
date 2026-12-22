const twilio = require('twilio');
require('dotenv').config();

let cachedClient = null;

function getTwilioClient() {
    const accountSid = process.env.TWILIO_ACCOUNT_SID;
    const authToken = process.env.TWILIO_AUTH_TOKEN;
    const twilioPhoneNumber = process.env.TWILIO_PHONE_NUMBER;

    if (!accountSid || !authToken || !twilioPhoneNumber) {
        return null;
    }

    if (!cachedClient) {
        cachedClient = twilio(accountSid, authToken);
    }

    return { client: cachedClient, twilioPhoneNumber };
}

exports.sendWhatsApp = async (req, res) => {
    const { phoneNumber, message } = req.body;

    if (!phoneNumber || !message) {
        return res.status(400).json({ error: 'Phone number and message are required.' });
    }

    const twilioConfig = getTwilioClient();
    if (!twilioConfig) {
        return res.status(503).json({
            error: 'WhatsApp messaging is not configured. Set TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, and TWILIO_PHONE_NUMBER in server/.env.',
        });
    }

    try {
        const formattedPhoneNumber = `whatsapp:+91${phoneNumber.replace(/[^0-9]/g, '')}`;
        const result = await twilioConfig.client.messages.create({
            body: message,
            from: `whatsapp:${twilioConfig.twilioPhoneNumber}`,
            to: formattedPhoneNumber,
        });

        console.log('WhatsApp message sent:', result.sid);
        res.json({ success: true, messageSid: result.sid });

    } catch (error) {
        console.error('Error sending WhatsApp message:', error);
        res.status(500).json({ error: 'Failed to send WhatsApp message.' });
    }
};