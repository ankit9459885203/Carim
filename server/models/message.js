const Sequelize = require('sequelize');

module.exports = function (sequelize, DataTypes) {

  const message = sequelize.define('message', {
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    sender_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0
    },
    reciever_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0
    },
    chatConstant_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0
    },
    bookingId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0
    },
    message: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: ""
    },
    msgType: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
      comment: "1=>msg,2=>image,3=>video,4=>call"
    },
    deletedId: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: ""
    },
    readStatus: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
      comment: "1=>read,0=>unread"
    }
  }, {
    sequelize,
    tableName: 'message',
    timestamps: true,
    paranoid: true
  });

  // 🔥 ready for future associations
  message.associate = function (models) {
    // later:
    // message.belongsTo(models.users, { foreignKey: 'sender_id' });
    // message.belongsTo(models.users, { foreignKey: 'reciever_id' });
    // message.belongsTo(models.chat_constant, { foreignKey: 'chatConstant_id' });
    // message.belongsTo(models.bookings, { foreignKey: 'bookingId' });
  };

  return message;
};