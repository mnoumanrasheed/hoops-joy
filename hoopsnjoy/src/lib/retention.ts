import { CustomRequest, Media } from './models';
export async function scheduleOrderMediaDeletion(orderId: string) {
  const requests = await CustomRequest.find({ linkedOrder: orderId }).lean();
  const ids = requests.flatMap((r) => r.media || []);
  if (ids.length)
    await Media.updateMany(
      { publicId: { $in: ids } },
      { $set: { deleteAfter: new Date(Date.now() + 60 * 86400000) } },
    );
}
