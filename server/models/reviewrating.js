const Sequelize = require('sequelize');

module.exports = function (sequelize, DataTypes) {

  const reviewrating = sequelize.define('reviewrating', {
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    ratedBy: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    ratedTo: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    bookingId: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    rating: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: ""
    },
    review: {
      type: DataTypes.TEXT,
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'reviewrating',
    timestamps: true,
    paranoid: true
  });

reviewrating.associate = function (models) {
  reviewrating.belongsTo(models.users, { foreignKey: 'ratedBy', as: 'ratedby' });
  reviewrating.belongsTo(models.users, { foreignKey: 'ratedTo', as: 'ratedto' });
  reviewrating.belongsTo(models.bookings, { foreignKey: 'bookingId', as: 'ratedbooking' });
};

  return reviewrating;
};