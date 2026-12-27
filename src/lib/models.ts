import mongoose, { Schema, models, model } from "mongoose";
const EntrySchema = new Schema({
  customerName: {type:String, required:true, trim:true, maxlength:80},
  phone: {type:String, required:true, match:/^[6-9]\d{9}$/},
  amount: {type:Number, required:true, min:1, max:1000000},
  item: {type:String, required:true, trim:true, maxlength:120},
  token: {type:String, required:true, unique:true, index:true},
  status: {type:String, enum:["pending","confirmed","disputed","paid"], default:"pending", index:true},
  disputeReason: {type:String, default:""},
  disputeNote: {type:String, default:"", maxlength:500},
  confirmedAt: {type:Date, default:null},
  paidAt: {type:Date, default:null}
}, {timestamps:true});
export const Entry = models.Entry || model("Entry", EntrySchema);