const { Sequelize } = require('sequelize')

const sequelize = new Sequelize(
  'lumora',
  'root',
  'asheera@2006',
  {
    host: 'localhost',
    dialect: 'mysql',
  }
)

module.exports = sequelize