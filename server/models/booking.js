const Sequelize = require('sequelize');

module.exports = function (sequelize, DataTypes) {

  const bookings = sequelize.define('bookings', {
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    driverId: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    orderId: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: ""
    },
    status: {
      type: DataTypes.ENUM('0','1','2','3','4','5'),
      allowNull: false,
      defaultValue: "0"
    },
    request: {
      type: DataTypes.ENUM('0','1','2'),
      allowNull: false,
      defaultValue: "0"
    },
    otpbooking: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: ""
    },
    pickupLocation: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: ""
    },
    dropLocation: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: ""
    },
    pickupLatitude: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: ""
    },
    pickupLongitude: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: ""
    },
    dropLatitude: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: ""
    },
    dropLongitude: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: ""
    },
    numberOfPassenger: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: ""
    },
    rideType: {
      type: DataTypes.ENUM('0','1'),
      allowNull: false,
      defaultValue: "0"
    },
    bookingPrice: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: ""
    },
    paymentMethod: {
      type: DataTypes.ENUM('0','1'),
      allowNull: false,
      defaultValue: "0"
    },
    bookingDate: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
    }
  }, {
    sequelize,
    tableName: 'bookings',
    timestamps: true,
    paranoid: true
  });

bookings.associate = function (models) {
  bookings.belongsTo(models.users, { foreignKey: 'userId', as: 'userbook' });
  bookings.belongsTo(models.users, { foreignKey: 'driverId', as: 'driverbook' });
};

  return bookings;
};