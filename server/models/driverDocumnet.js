const Sequelize = require('sequelize');

module.exports = function (sequelize, DataTypes) {

  const driverDocuments = sequelize.define('driverDocuments', {
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    image: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: ""
    },
    driverId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
      references: {
        model: 'users',
        key: 'id'
      }
    }
  }, {
    sequelize,
    tableName: 'driverDocuments',
    timestamps: true
  });

  // 🔥 keep ready for future (no relation for now)
  driverDocuments.associate = function (models) {
    // we will add later
  };

  return driverDocuments;
};