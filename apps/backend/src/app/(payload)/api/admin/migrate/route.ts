import { getPayload, type Migration } from 'payload'
import configPromise from '@payload-config'
import { migrations } from '@/migrations'

export async function GET(req: Request) {
	const token = req.headers.get('x-migration-token')

	const expected = process.env.PRIVATE_MIGRATION_TOKEN ?? process.env.MIGRATION_TOKEN

	if (!expected || token !== expected) {
		return Response.json({ error: 'Unauthorized' }, { status: 401 })
	}

	try {
		const payload = await getPayload({ config: configPromise })

		// Pass the bundled migrations: the standalone build has no src/migrations folder on disk
		await payload.db.migrate({ migrations: migrations as unknown as Migration[] })

		return Response.json({
			success: true,
			message: 'Migration completed'
		})
	} catch (error: any) {
		console.error('Migration failed:', error)
		return Response.json({
			error: error.message,
			details: error.stack
		}, { status: 500 })
	}
}