const { Router } = require('express')

const CuponController = require('../controller/cupon.controller');
const CuponService = require('../../application/use-cases/cupon.service');
const CuponMongoRepository = require('../../infrastructure/repositories/database/mongo/cupon.mongo.repository');
const asyncHandler = require('../utils/async.handler');

const cuponRepository = new CuponMongoRepository();
const cuponService = new CuponService(cuponRepository);
const cuponController = new CuponController(cuponService);

const router = Router();


/**
 * @swagger
 * tags: 
 *   name: Cupons
 *   description: Cupon management
 */

/**
 * @swagger
 * /cupons:
 *   get:
 *     summary: Get all cupons
 *     tags: [Cupons]
 *     responses:
 *       200:
 *         description: List of cupons
 *         content:
 *           application/json:
 *             schema:
 *                type: array
 *                items:
 *                  $ref: '#/components/schemas/Cupon'
 */
router.get('/', asyncHandler(cuponController.getAll));

/**
 * @swagger
 * /cupons/{id}:
 *   get:
 *     summary: Get a cupon by ID
 *     tags: [Cupons]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Cupon details
 *         content:
 *           application/json:
 *             schema: 
 *                $ref: '#/components/schemas/Cupon'
 *       404:
 *         description: Cupon not found
 */
router.get('/:id', asyncHandler(cuponController.getById));

/**
 * @swagger
 * /cupons:
 *   post:
 *     summary: Create a new cupon
 *     tags: [Cupons]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *              $ref: '#/components/schemas/CuponInput'
 *     responses:
 *       201:
 *         description: Created cupon
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Cupon'
 *       400:
 *          description: Bad request
 */
router.post('/', asyncHandler(cuponController.create));

/**
 * @swagger
 * /cupons/{id}:
 *   put:
 *     summary: Update a cupon
 *     tags: [Cupons]
 *     security:
 *       - bearerAuth: []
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
 *             $ref: '#/components/schema/CuponInput'
 *     responses:
 *       200:
 *         description: Updated cupon
 *         content:
 *           application/json:
 *             schema:
 *                $ref: '#/components/schemas/Cupon'
 *       404:
 *         description: Cupon not found
 */
router.put('/:id', asyncHandler(cuponController.update));

/**
 * @swagger
 * /cupons/{id}:
 *   delete:
 *     summary: Delete a cupon
 *     tags: [Cupons]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: 
 *           type: string
 *     responses:
 *       204:
 *         description: No content
 *       404:
 *         description: Cupon not found 
 */
router.delete('/:id', asyncHandler(cuponController.delete));

module.exports = router; 
