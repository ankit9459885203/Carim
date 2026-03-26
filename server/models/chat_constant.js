const Sequelize = require('sequelize');

module.exports = function (sequelize, DataTypes) {

  const chat_constant = sequelize.define('chat_constant', {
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
    lastMessage_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0
    },
    bookingId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0
    },
    deletedId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0
    },
    status: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1
    }
  }, {
    sequelize,
    tableName: 'chat_constant',
    timestamps: true,
    paranoid: true
  });

  // 🔥 ready for future associations
  chat_constant.associate = function (models) {
    // later:
    // chat_constant.belongsTo(models.users, { foreignKey: 'sender_id' });
    // chat_constant.belongsTo(models.users, { foreignKey: 'reciever_id' });
    // chat_constant.belongsTo(models.bookings, { foreignKey: 'bookingId' });
  };

  return chat_constant;
};