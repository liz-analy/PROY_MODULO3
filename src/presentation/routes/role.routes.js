const { Router } = require('express');
const RoleController = require('../controller/role.controller');
const RoleService = require('../../application/use-cases/role.service');
const RoleMongoRepository = require('../../infrastructure/repositories/database/mongo/role.mongo.repository');
const asyncHandler = require('../utils/async.handler');

const authMiddleware = require('../middlewares/auth.middleware');
const isAdmin = require('../middlewares/admin.middleware')

const roleRepository = new RoleMongoRepository();
const roleService = new RoleService(roleRepository);
const roleController = new RoleController(roleService);

const router = Router();
/**
 * @swagger
 * tags:
 *   name: Roles
 *   description: Role management
 */

/**
 * @swagger
 * /roles:
 *   get:
 *     summary: List all roles
 *     tags: [Roles]
 *     responses:
 *       200:
 *          description: List roles
 *          content:
 *            application/json:
 *              schema:
 *                type: array
 *                items:
 *                   $ref: '#/components/schemas/Role'
 */
router.get('/', asyncHandler(roleController.getAll));

/**
 * @swagger
 * /roles/{id}:
 *   get:
 *     summary: Get a role by ID
 *     tags: [Roles]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *      200:
 *        description: Role details
 *        content: 
 *          application/json:
 *             schema:
 *               $ref: '#/components/schemas/Role'
 *      404:
 *        description: Role not found
 */
router.get('/:id', asyncHandler(roleController.getById));

/**
 * @swagger
 * /roles:
 *   post:
 *     summary: Create a new role
 *     tags: [Roles]
 *     requestBody:
 *       requires: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RoleInput'
 *     responses:
 *       201:
 *         description: Created role
 *         content:
 *           application/json:
 *              schema:
 *                $ref: '#/components/schemas/Role'
 *       400: 
 *         description: Bad request
 *       409: 
 *         description: Role exists
 *       403:
 *         description: Access denied. Administrator role required.
 */
router.post('/', authMiddleware, isAdmin, asyncHandler(roleController.create));

/**
 * @swagger
 * /roles/{id}:
 *   put:
 *     summary: Update a role
 *     tags: [Roles]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RoleInput'
 *     responses:
 *       200:
 *         description: The update role
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Role'
 *       404:
 *         description: Role not found
 *       403:
 *         description: Access denied. Administrator role required.
 */
router.put('/:id', authMiddleware, isAdmin, asyncHandler(roleController.update));

/**
 * @swagger
 * /roles/{id}:
 *   delete:
 *     summary: Delete a role
 *     tags: [Roles]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: 
 *            type: string
 *     responses:
 *       204:
 *         description: No content
 *       404:
 *          description: Role not found
 *       403:
 *          description: Access denied. Administrator role required.
 */
router.delete('/:id', authMiddleware, isAdmin,  asyncHandler(roleController.delete));

module.exports = router;