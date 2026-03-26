const Sequelize = require('sequelize');

module.exports = function (sequelize, DataTypes) {

  const faqs = sequelize.define('faqs', {
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    question: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    answer: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'faqs',
    timestamps: true,
    paranoid: true
  });

  // 🔥 ready for future use
  faqs.associate = function (models) {
    // no relations needed
  };

  return faqs;
};