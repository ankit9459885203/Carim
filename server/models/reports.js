const Sequelize = require('sequelize');

module.exports = function (sequelize, DataTypes) {

  const reports = sequelize.define('reports', {
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    bookingId: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    reportBy: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    reportTo: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    rason: {
      type: DataTypes.TEXT,
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'reports',
    timestamps: true,
    paranoid: true
  });

reports.associate = function (models) {
  reports.belongsTo(models.users, { foreignKey: 'reportBy', as: 'reportedby' });  // jo complaint kr rhaa
  reports.belongsTo(models.users, { foreignKey: 'reportTo', as: 'reportedto' });   // jis driver user ki complaint ho rhi
  reports.belongsTo(models.bookings, { foreignKey: 'bookingId', as: 'reportedbooking' }); // id of that booking
};

  return reports;
};