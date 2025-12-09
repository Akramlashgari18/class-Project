//step14: moarefi Category Model
import { Injectable } from '@angular/core';

export interface CategoryModel{
  id: number; //nam: noe = meghdar ;
  title: string;
}

@Injectable({
  providedIn: 'root',
})
//class Category Service
export class Category {
  //apiURL-> vasl kardan CATEGORI SERVICE be BACKEND
  //adrdess ro az backend-> WebAPI-> Store.WebAPI-> Properties-> lunchSetting ->"applicationUrl" : "....." barmidarim
  private apiURL = 'http://localhost:5197/category';

//servicehaee ke piade sazi she:
//1-GetAllCategories()
//2-CreateCategory()
//3-UpdateCategory()
//4-DeleteCategory()
//GetByIDCategory()

}
