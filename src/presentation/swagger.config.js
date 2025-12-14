const { format } = require('morgan');
const swaggerJSDoc = require('swagger-jsdoc');

const swaggerDefinition = {
    openapi: '3.0.0',
    info: {
        title: 'API Documentation',
        version: '1.0.0',
        description: 'Documentation for the API',
    },

    servers: [
        {
            url: `http://localhost:${process.env.PORT || 8080}/api/v1`,
            description: 'Development Server',
        },
    ],
    components: {
        securitySchemes: {
            bearerAuth: {
                type: 'http',
                scheme: 'bearer',
                bearerFormat: 'JWT'
            }
        },
        schemas: {
            User: {
                type: 'object',
                properties: {
                    id: {
                        type: 'string',
                        example: 'John Doe'
                    },
                    name: {
                        type: 'string',
                        example: 'John Doe'
                    },
                    email: {
                        type: 'string',
                        example: 'jhon.doe@example.com'
                    },
                    roles: {
                        type: 'array',
                        items:{
                            type: 'string'
                        },
                        example: ['user']
                    }
                }
            },
            UserInput:{
                type: 'object',
                properties: {
                    name: {
                        type: 'string',
                        example: 'John Doe'
                    },
                    email:{
                        type: 'string',
                        example: 'jhon.doe@example.com'
                    },
                    password: {
                        type: 'string',
                        example: 'password123'
                    },
                    roles: {
                        type:'array',
                        items: {
                            type: 'string'
                        },
                        example:['user']
                    }
                }
            },
            Role: {
                type: 'object',
                properties: {
                    id: {
                        type: 'string',
                        example: '64f9a4b1a3b7c8d1e2f34567'
                    },
                    name: {
                        type: 'string', example: 'admin'
                    },
                }
            },
            RoleInput: {
                type: 'object',
                properties: {
                    name: {
                        type: 'string',
                        example: 'admin'
                    },
                }
            },
            Product: {
                type: 'object',
                properties: {
                    id: {
                        type: 'string',
                        example: '64f9a4b1a3b7c8d1e2f34567'
                    },
                    name: {
                        type: 'string',
                        example: 'Laptop'
                    },
                    description: {
                        type: 'string',
                        example: 'High performance'
                    },
                    price: {
                        type: 'number',
                        example: 1200
                    },
                    stock: {
                        type: 'number',
                        example: 10
                    },
                    category: {
                        type: 'string',
                        example: 'Electronic'
                    },
                    imageUrl: {
                        type: 'string',
                        example: 'laptop.jpg'
                    },
                    marca: {
                        type: 'string',
                        example: 'Dell'
                    }
                }
            },
            ProductInput:{
                type: 'object',
                properties: {
                    name: {
                        type: 'string',
                        example: 'Laptop'
                    },
                    description:{ 
                        type: 'string',
                        example: 'High performance'
                    },
                    price: {
                        type: 'number',
                        example: 1200
                    },
                    stock: {
                        type: 'number',
                        example: 10
                    },
                    category: {
                        type: 'string',
                        example: 'Electronics'
                    },
                    imageUrl: {
                        type: 'string',
                        example: 'laptop.jpg'
                    },
                    marca: {
                        type: 'string',
                        example: 'Dell'
                    }
                }
            },
            Order: {
                type: 'object',
                properties: {
                    id: {
                        type: 'string',
                        example: '64f9a4b1a3b7c8d1e2f34567'
                    },
                    producto: {
                        type: 'string',
                        example: 'Laptop'
                    },
                    description: {
                        type: 'string',
                        example: 'High performance'
                    },
                    cantidad: {
                        type: 'number',
                        example: 2
                    },
                    precio: {
                        type: 'number',
                        example: 1200
                    },
                    descuento: {
                        type: 'number',
                        example: 10
                    },
                    total: {
                        type: 'number',
                        example: 2160
                    },
                }
            },
            OrderInput:{
                type: 'object',
                properties:{
                    producto: {
                        type: 'string',
                        example: 'Laptop'
                    },
                    description: {
                        type: 'string',
                        example: 'High performance'
                    },
                    cantidad: {
                        type: 'number',
                        example: 2
                    },
                    precio: {
                        type: 'number',
                        example: 1200
                    },
                    descuento: {
                        type: 'number',
                        example: 10
                    },
                }
            },

            Cupon: {
                type: 'object',
                properties: {
                    id: {
                        type: 'string',
                        example: '64f9c1a2b3c4d5e6f7a8b9c0'
                    },
                    code: {
                        type: 'string',
                        example: 'DESCUENTO10'
                    },
                    description: {
                        type: 'string',
                        example: 'Descuento del 10%'
                    },
                    discount: {
                        type: 'number',
                        example: 10
                    },
                    expirationDate: {
                        type: 'string',
                        format: 'date',
                        example: '2025-12-31'
                    }
                }
            },

            CuponInput: {
                type: 'object',
                required: ['code', 'discount', 'expirationDate'],
                properties: {
                    code: {
                        type: 'string',
                        example: 'DESCUENTO10'
                    },
                    description: {
                        type: 'string',
                        example: 'Descuento del 10%'
                    },
                    discount: {
                        type: 'number',
                        example: 10
                    },
                    expirationDate: {
                        type: 'string',
                        format: 'date',
                        example: '2025-12-31'
                    }
                }
            },

        }
    },
    security: [{
        bearerAuth: []
    }]
};

const options = {
    swaggerDefinition,

    apis: ['./src/presentation/routes/*.js']
};

const swaggerSpec = swaggerJSDoc(options);

module.exports = swaggerSpec;