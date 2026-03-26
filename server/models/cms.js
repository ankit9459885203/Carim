const Sequelize = require('sequelize');

module.exports = function (sequelize, DataTypes) {

  const cms = sequelize.define('cms', {
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    // this type (1,2,3,4) is used to fetch the content in controller layer,  we are not using the title to fetch coz tittle can be lengthy  and may inclue special characters 
    type: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1
    },
    title: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: ""
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'cms',
    timestamps: true
  });

 

  return cms;
};