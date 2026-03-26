const Sequelize = require('sequelize');

module.exports = function (sequelize, DataTypes) {

  const transactions = sequelize.define('transactions', {
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0
    },
    driverId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0
    },
    bookingId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0
    },
    totalAmount: {
      type: DataTypes.DOUBLE(10, 2),
      allowNull: false,
      defaultValue: 0.00
    },
    stripeCharge: {
      type: DataTypes.DOUBLE(10, 2),
      allowNull: false,
      defaultValue: 0.00
    },
    trasactionid: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: ""
    },
    paymentStatus: {
      type: DataTypes.ENUM('0','1','2'),
      allowNull: false,
      defaultValue: "0"
    },
    paymentMethod: {
      type: DataTypes.ENUM('0','1','2'),
      allowNull: false,
      defaultValue: "0"
    }
  }, {
    sequelize,
    tableName: 'transactions',
    timestamps: true,
    paranoid: true
  });

transactions.associate = function (models) {
  transactions.belongsTo(models.users, { foreignKey: 'userId', as: 'usertransaction' });
  transactions.belongsTo(models.users, { foreignKey: 'driverId', as: 'drivertransaction' });
  transactions.belongsTo(models.bookings, { foreignKey: 'bookingId', as: 'transactionbooking' });
};

  return transactions;
};