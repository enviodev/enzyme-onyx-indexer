import { indexer } from "envio";

indexer.onEvent({ contract: "ContinuousFlatRatePerformanceFeeTracker", event: "HighWaterMarkAdjusted" }, async ({ event, context }) => {
  context.CFRPerfFeeTracker_HighWaterMarkAdjusted.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    highWaterMark: event.params.highWaterMark,
    timestamp: event.params.timestamp,
  });
});

indexer.onEvent({ contract: "ContinuousFlatRatePerformanceFeeTracker", event: "HighWaterMarkUpdated" }, async ({ event, context }) => {
  context.CFRPerfFeeTracker_HighWaterMarkUpdated.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    highWaterMark: event.params.highWaterMark,
  });
});

indexer.onEvent({ contract: "ContinuousFlatRatePerformanceFeeTracker", event: "HurdleRateSet" }, async ({ event, context }) => {
  context.CFRPerfFeeTracker_HurdleRateSet.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    hurdleRate: event.params.hurdleRate,
  });
});

indexer.onEvent({ contract: "ContinuousFlatRatePerformanceFeeTracker", event: "RateSet" }, async ({ event, context }) => {
  context.CFRPerfFeeTracker_RateSet.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    rate: event.params.rate,
  });
});

indexer.onEvent({ contract: "ContinuousFlatRatePerformanceFeeTracker", event: "Settled" }, async ({ event, context }) => {
  context.CFRPerfFeeTracker_Settled.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    valueDue: event.params.valueDue,
  });
});
