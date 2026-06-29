import { indexer } from "envio";

indexer.onEvent({ contract: "FeeHandler", event: "EntranceFeeSet" }, async ({ event, context }) => {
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

indexer.onEvent({ contract: "FeeHandler", event: "EntranceFeeSettled" }, async ({ event, context }) => {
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

indexer.onEvent({ contract: "FeeHandler", event: "ExitFeeSet" }, async ({ event, context }) => {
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

indexer.onEvent({ contract: "FeeHandler", event: "ExitFeeSettled" }, async ({ event, context }) => {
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

indexer.onEvent({ contract: "FeeHandler", event: "FeeAssetSet" }, async ({ event, context }) => {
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

indexer.onEvent({ contract: "FeeHandler", event: "FeesClaimed" }, async ({ event, context }) => {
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

indexer.onEvent({ contract: "FeeHandler", event: "ManagementFeeSet" }, async ({ event, context }) => {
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

indexer.onEvent({ contract: "FeeHandler", event: "ManagementFeeSettled" }, async ({ event, context }) => {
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

indexer.onEvent({ contract: "FeeHandler", event: "PerformanceFeeSet" }, async ({ event, context }) => {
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

indexer.onEvent({ contract: "FeeHandler", event: "PerformanceFeeSettled" }, async ({ event, context }) => {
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

indexer.onEvent({ contract: "FeeHandler", event: "TotalValueOwedUpdated" }, async ({ event, context }) => {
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

indexer.onEvent({ contract: "FeeHandler", event: "UserValueOwedUpdated" }, async ({ event, context }) => {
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
