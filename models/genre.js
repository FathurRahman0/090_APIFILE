module.exports = (sequelize, DataTypes) => {
    const genre = sequelize.define("genre", {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
    }, {
        tableName: "genre",
        timestamps: true
    });

    genre.associate = (models) => {

        genre.belongsToMany(models.komik, {
            through: "komik_genre",
            foreignKey: "genre_id",
            otherKey: "komik_id",
            as: "komik",
        });
    };

    return genre;
};