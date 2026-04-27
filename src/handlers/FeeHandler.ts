import { FeeHandler } from "generated";

FeeHandler.EntranceFeeSet.handler(async ({ event, context }) => {
  context.FeeHandler_EntranceFeeSet.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    feeBps: event.params.feeBps,
    recipient: event.params.recipient,
  });
});

FeeHandler.EntranceFeeSettled.handler(async ({ event, context }) => {
  context.FeeHandler_EntranceFeeSettled.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    recipient: event.params.recipient,
    value: event.params.value,
  });
});

FeeHandler.ExitFeeSet.handler(async ({ event, context }) => {
  context.FeeHandler_ExitFeeSet.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    feeBps: event.params.feeBps,
    recipient: event.params.recipient,
  });
});

FeeHandler.ExitFeeSettled.handler(async ({ event, context }) => {
  context.FeeHandler_ExitFeeSettled.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    recipient: event.params.recipient,
    value: event.params.value,
  });
});

FeeHandler.FeeAssetSet.handler(async ({ event, context }) => {
  context.FeeHandler_FeeAssetSet.set({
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

FeeHandler.FeesClaimed.handler(async ({ event, context }) => {
  context.FeeHandler_FeesClaimed.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    onBehalf: event.params.onBehalf,
    value: event.params.value,
    feeAsset: event.params.feeAsset,
    feeAssetAmount: event.params.feeAssetAmount,
  });
});

FeeHandler.ManagementFeeSet.handler(async ({ event, context }) => {
  context.FeeHandler_ManagementFeeSet.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    managementFeeTracker: event.params.managementFeeTracker,
    recipient: event.params.recipient,
  });
});

FeeHandler.ManagementFeeSettled.handler(async ({ event, context }) => {
  context.FeeHandler_ManagementFeeSettled.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    recipient: event.params.recipient,
    value: event.params.value,
  });
});

FeeHandler.PerformanceFeeSet.handler(async ({ event, context }) => {
  context.FeeHandler_PerformanceFeeSet.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    performanceFeeTracker: event.params.performanceFeeTracker,
    recipient: event.params.recipient,
  });
});

FeeHandler.PerformanceFeeSettled.handler(async ({ event, context }) => {
  context.FeeHandler_PerformanceFeeSettled.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    recipient: event.params.recipient,
    value: event.params.value,
  });
});

FeeHandler.TotalValueOwedUpdated.handler(async ({ event, context }) => {
  context.FeeHandler_TotalValueOwedUpdated.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    value: event.params.value,
  });
});

FeeHandler.UserValueOwedUpdated.handler(async ({ event, context }) => {
  context.FeeHandler_UserValueOwedUpdated.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    user: event.params.user,
    value: event.params.value,
  });
});
