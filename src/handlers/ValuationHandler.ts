import { ValuationHandler } from "generated";

ValuationHandler.AssetRateSet.handler(async ({ event, context }) => {
  context.ValuationHandler_AssetRateSet.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    asset: event.params.asset,
    rate: event.params.rate,
    expiry: event.params.expiry,
  });
});

ValuationHandler.PositionTrackerAdded.handler(async ({ event, context }) => {
  context.ValuationHandler_PositionTrackerAdded.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    positionTracker: event.params.positionTracker,
  });
});

ValuationHandler.PositionTrackerRemoved.handler(async ({ event, context }) => {
  context.ValuationHandler_PositionTrackerRemoved.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    positionTracker: event.params.positionTracker,
  });
});

ValuationHandler.ShareValueUpdated.handler(async ({ event, context }) => {
  context.ValuationHandler_ShareValueUpdated.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    netShareValue: event.params.netShareValue,
    trackedPositionsValue: event.params.trackedPositionsValue,
    untrackedPositionsValue: event.params.untrackedPositionsValue,
    totalFeesOwed: event.params.totalFeesOwed,
  });
});
