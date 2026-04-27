import { Shares } from "generated";

Shares.AdminAdded.handler(async ({ event, context }) => {
  context.Shares_AdminAdded.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    admin: event.params.admin,
  });
});

Shares.AdminRemoved.handler(async ({ event, context }) => {
  context.Shares_AdminRemoved.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    admin: event.params.admin,
  });
});

Shares.Approval.handler(async ({ event, context }) => {
  context.Shares_Approval.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    owner: event.params.owner,
    spender: event.params.spender,
    value: event.params.value,
  });
});

Shares.AssetWithdrawn.handler(async ({ event, context }) => {
  context.Shares_AssetWithdrawn.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    caller: event.params.caller,
    asset: event.params.asset,
    to: event.params.to,
    amount: event.params.amount,
  });
});

Shares.DepositHandlerAdded.handler(async ({ event, context }) => {
  context.Shares_DepositHandlerAdded.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    depositHandler: event.params.depositHandler,
  });
});

Shares.DepositHandlerRemoved.handler(async ({ event, context }) => {
  context.Shares_DepositHandlerRemoved.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    depositHandler: event.params.depositHandler,
  });
});

Shares.FeeHandlerSet.handler(async ({ event, context }) => {
  context.Shares_FeeHandlerSet.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    feeHandler: event.params.feeHandler,
  });
});

Shares.Initialized.handler(async ({ event, context }) => {
  context.Shares_Initialized.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    version: event.params.version,
  });
});

Shares.OwnershipTransferStarted.handler(async ({ event, context }) => {
  context.Shares_OwnershipTransferStarted.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    previousOwner: event.params.previousOwner,
    newOwner: event.params.newOwner,
  });
});

Shares.OwnershipTransferred.handler(async ({ event, context }) => {
  context.Shares_OwnershipTransferred.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    previousOwner: event.params.previousOwner,
    newOwner: event.params.newOwner,
  });
});

Shares.RedeemHandlerAdded.handler(async ({ event, context }) => {
  context.Shares_RedeemHandlerAdded.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    redeemHandler: event.params.redeemHandler,
  });
});

Shares.RedeemHandlerRemoved.handler(async ({ event, context }) => {
  context.Shares_RedeemHandlerRemoved.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    redeemHandler: event.params.redeemHandler,
  });
});

Shares.SharesTransferValidatorSet.handler(async ({ event, context }) => {
  context.Shares_SharesTransferValidatorSet.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    validator: event.params.validator,
  });
});

Shares.Transfer.handler(async ({ event, context }) => {
  context.Shares_Transfer.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    from: event.params.from,
    to: event.params.to,
    value: event.params.value,
  });
});

Shares.ValuationHandlerSet.handler(async ({ event, context }) => {
  context.Shares_ValuationHandlerSet.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    valuationHandler: event.params.valuationHandler,
  });
});

Shares.ValueAssetSet.handler(async ({ event, context }) => {
  context.Shares_ValueAssetSet.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    valueAsset: event.params.valueAsset,
  });
});
