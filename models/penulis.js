module.exports = (sequelize, DataTypes) => {
    const author = sequelize.define("author", {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        email: {
            type: DataTypes.TEXT,
            allowNull: false,
            unique: true
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false,
        },
    }, {
        tableName: "author",
        timestamps: true
    });

    author.associate = (models) => {
        author.hasMany(models.komik, {
            foreignKey: "author_id",
            as: "komik",
        });
    };

    return author;
};