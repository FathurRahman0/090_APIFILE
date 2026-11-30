module.exports = (sequelize, DataTypes) => {
    const komik = sequelize.define("komik", {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        title: {
            type: DataTypes.STRING, 
            allowNull: false,
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: false,
        },
        published_year: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        image: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        author_id: {
            type: DataTypes.INTEGER,
            allowNull: false,   
        }
    }, {
        tableName: "komik",
        timestamps: false
    });
    komik.accociate=(models) => {
        komik.belongsTo(models.author, {
            foreignKey: "author_id",
            as: "author",
        });
        komik.belongsToMany(models.genre, {
            trough: "komik_genre",
            foreignKey: "komik_id",
            otherKey : "genre_id",
            as: "genres",
        });
    };
    return komik;

};


