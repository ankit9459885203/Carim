const Sequelize = require('sequelize');

// these are banners for the home page (promotional banners, offers, ads)
module.exports = function (sequelize, DataTypes) {

  const banners = sequelize.define('banners', {
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    title: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    image: {
      type: DataTypes.STRING(255),
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'banners',
    timestamps: true,
    paranoid: true
  });

  // 🔥 ready for future use
  banners.associate = function (models) {
    // no relations for now
  };

  return banners;
};