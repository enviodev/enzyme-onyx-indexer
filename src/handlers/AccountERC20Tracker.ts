import { AccountERC20Tracker } from "generated";

AccountERC20Tracker.AccountSet.handler(async ({ event, context }) => {
  context.AccountERC20Tracker_AccountSet.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    account: event.params.account,
  });
});

AccountERC20Tracker.AssetAdded.handler(async ({ event, context }) => {
  context.AccountERC20Tracker_AssetAdded.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    asset: event.params.asset,
  });
});

AccountERC20Tracker.AssetRemoved.handler(async ({ event, context }) => {
  context.AccountERC20Tracker_AssetRemoved.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    asset: event.params.asset,
  });
});
