const Sequelize = require("sequelize");

module.exports = (sequelize, DataTypes) => {

  const users = sequelize.define(
    "users",
    {
      id: {
        autoIncrement: true,
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
      },
      role: {
        type: DataTypes.ENUM("0", "1", "2", "3"),
        allowNull: false,
        defaultValue: "1",
      },
      firstName: {
        type: DataTypes.STRING(255),
        allowNull: false,
        defaultValue: "",
      },
      lastName: {
        type: DataTypes.STRING(255),
        allowNull: false,
        defaultValue: "",
      },
      isProfileComplete: {
        type: DataTypes.ENUM("0", "1"),
        allowNull: false,
        defaultValue: "0",
      },
      email: {
        type: DataTypes.STRING(255),
        allowNull: false,
        defaultValue: "",
      },
      countryCode: {
        type: DataTypes.STRING(50),
        allowNull: false,
        defaultValue: "",
      },
      phoneNumber: {
        type: DataTypes.STRING(100),
        allowNull: false,
        defaultValue: "",
      },
      password: {
        type: DataTypes.STRING(255),
        allowNull: false,
        defaultValue: "",
      },
      image: {
        type: DataTypes.STRING(255),
        allowNull: false,
        defaultValue: "",
      },
      otp: {
        type: DataTypes.STRING(255),
        allowNull: false,
        defaultValue: "",
      },
      rideOtp: {
        type: DataTypes.STRING(255),
        allowNull: false,
        defaultValue: "",
      },
      otpVerify: {
        type: DataTypes.ENUM("0", "1"),
        allowNull: false,
        defaultValue: "0",
      },
      status: {
        type: DataTypes.ENUM("0", "1"),
        allowNull: false,
        defaultValue: "1",
      },
      loginTime: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      bio: {
        type: DataTypes.STRING(900),
        allowNull: false,
        defaultValue: "",
      },
      location: {
        type: DataTypes.STRING(255),
        allowNull: false,
        defaultValue: "",
      },
      latitude: {
        type: DataTypes.STRING(255),
        allowNull: false,
        defaultValue: "",
      },
      longitude: {
        type: DataTypes.STRING(255),
        allowNull: false,
        defaultValue: "",
      },
      isNotificationOn: {
        type: DataTypes.ENUM("0", "1"),
        allowNull: false,
        defaultValue: "1",
      },
      deviceToken: {
        type: DataTypes.STRING(255),
        allowNull: true,
        defaultValue: "",
      },
      deviceType: {
        type: DataTypes.STRING(255),
        allowNull: true,
        defaultValue: "",
      },
      socketId: {
        type: DataTypes.STRING(255),
        allowNull: false,
        defaultValue: "",
      },
      online: {
        type: DataTypes.ENUM("0", "1"),
        allowNull: false,
        defaultValue: "0",
      },
      customerId: {
        type: DataTypes.STRING(255),
        allowNull: false,
        defaultValue: "",
      },
      accountId: {
        type: DataTypes.STRING(255),
        allowNull: false,
        defaultValue: "",
      },
      hashAccount: {
        type: DataTypes.ENUM("0", "1"),
        allowNull: false,
        defaultValue: "0",
      },
      country: {
        type: DataTypes.STRING(255),
        allowNull: false,
        defaultValue: "",
      },
      city: {
        type: DataTypes.STRING(255),
        allowNull: false,
        defaultValue: "",
      },
      state: {
        type: DataTypes.STRING(255),
        allowNull: false,
        defaultValue: "",
      },
      gender: {
        type: DataTypes.ENUM("0", "1", "2"),
        allowNull: false,
        defaultValue: "0",
      },
      block: {
        type: DataTypes.ENUM("0", "1"),
        allowNull: false,
        defaultValue: "0",
      },
      suspend: {
        type: DataTypes.ENUM("0", "1"),
        allowNull: false,
        defaultValue: "0",
      },
      approve: {
        type: DataTypes.ENUM("0", "1", "2"),
        allowNull: false,
        defaultValue: "0",
      },
      documentVerify: {
        type: DataTypes.ENUM("0", "1", "2"),
        allowNull: false,
        defaultValue: "0",
      },
      adminCommission: {
        type: DataTypes.STRING(255),
        allowNull: false,
        defaultValue: "",
      },
      totalAmount: {
        type: DataTypes.STRING(255),
        allowNull: false,
        defaultValue: "",
      },
      vehicle: {
        type: DataTypes.ENUM("0", "1"),
        allowNull: false,
        defaultValue: "0",
      },
    },
    {
      sequelize,
      tableName: "users",
      timestamps: true,
      paranoid: true,
    }
  );


users.associate = function (models) {

  // vehicle relation
  users.hasOne(models.vehicleDetails, {
    foreignKey: "driverId",
    as: "vehicleDetail"
  });

  // bank relation
  users.hasMany(models.userBanks, {
    foreignKey: 'userId',
    as: 'banks'
  });

  //reviewrating , also want to show rating fo drivers when we get them all
  users.hasMany(models.reviewrating, {
  foreignKey: 'ratedTo',
  as: 'receivedRatings'
});

};
  return users;
};