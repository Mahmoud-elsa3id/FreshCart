import { NextRequest, NextResponse } from "next/server";


export function GET(req:NextRequest){
   
   const users=[
    {id:1,name:'mohammed'},
    {id:2,name:'ahmed'}
]
    return NextResponse.json({users,status:200});
}
