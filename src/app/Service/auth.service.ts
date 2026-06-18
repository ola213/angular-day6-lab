import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'https://dummyjson.com/auth/login'; // Replace with your API URL

  constructor(private http: HttpClient) {}

  login(
  username: string,
  password: string
): Observable<any> {

  return this.http.post(
    this.apiUrl,
    {
      username,
      password
    }
  );

}

saveToken(
  token:string
){

  localStorage.setItem(
    'token',
    token
  );

}

isLoggedIn():boolean{

  return !!localStorage.getItem(
    'token'
  );

}

logout(){

  localStorage.removeItem(
    'token'
  );

}
}