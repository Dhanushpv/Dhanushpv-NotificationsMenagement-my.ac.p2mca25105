const notification = require('../db/models/notification');
const { successResponce, errorResponce } = require('../utils/userResponce');

exports.createNotification = async (req, res) => {
    try {

        let userid = req.body.userId;
        let message = req.body.message;
        let type = req.body.type;
        if (!userid || !message) {
            return res.status(400).json(errorResponce({ 
                data: null,
                message: "userId and message are required"
            }))
        }


        let newNotification = new notification({
            userId: userid,
            message: message,
            type: type
        });

        let savedNotification = await newNotification.save();

        res.status(201).json(successResponce({
            data: savedNotification,
            message: "Notification created successfully"
        }));



    } catch (error) {

        res.status(500).json(errorResponce({
            data: null,
            message: error.message || "Error creating notification"
        })) 

    }
        
    }

    //get notifications for a user

exports.getNotificationsByUserId = async (req, res) => {
    try {

        let userId = req.params.userId; 
        let notifications = await notification.find({ userId: userId }).sort({ createdAt: -1 });

        res.status(200).json(successResponce({
            data: notifications,
            message: "Notifications retrieved successfully"
        }));

    } catch (error) {

        res.status(500).json(errorResponce({    
            data: null,
            message: error.message || "Error retrieving notifications"
        }))
    }
}