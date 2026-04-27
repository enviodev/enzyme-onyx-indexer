import { ContinuousFlatRatePerformanceFeeTracker } from "generated";

ContinuousFlatRatePerformanceFeeTracker.HighWaterMarkAdjusted.handler(async ({ event, context }) => {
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

ContinuousFlatRatePerformanceFeeTracker.HighWaterMarkUpdated.handler(async ({ event, context }) => {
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

ContinuousFlatRatePerformanceFeeTracker.HurdleRateSet.handler(async ({ event, context }) => {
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

ContinuousFlatRatePerformanceFeeTracker.RateSet.handler(async ({ event, context }) => {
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

ContinuousFlatRatePerformanceFeeTracker.Settled.handler(async ({ event, context }) => {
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
