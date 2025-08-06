import { Model, DataTypes } from "sequelize";
import sequelize from "../config/database.config";

export class Product extends Model {
    public id!: number;
    public name!: string;
    public description!: string;
    public price!: number;
    public category!: string;
    public image!: string;
}


Product.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    description: {
        type: DataTypes.STRING,
        allowNull: false
    },
    price: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    sales: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    category: {
        type: DataTypes.STRING,
        allowNull: false
    },
    image: {
        type: DataTypes.STRING,
        allowNull: false
    }
}, {
    sequelize,
    modelName: 'Product',
    timestamps: true
});

export default Product