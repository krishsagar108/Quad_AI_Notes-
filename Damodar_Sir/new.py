# # a  = 65
# # b = 75

# # if a==b:
# #     print("equal")
    

    
# # elif type(a)==type(b):
# #     print("Type same")

# # else:
# #     print("error")
    
# aditya = [1,2,3,4,5,6]
# print(aditya[-6])
# '''
# helo this is multi line comment
# '''

# str = "adfadf"  dasdasasdasd'sdf


# def factorial(num):
#     box = ""
#     while num>0:
#         box+=f"{str(num)} X "
#         num= num - 1
#     else:
#         box+=str(num)
#     print(box)
    
# factorial(5)


def factorial(num):
    box = ""
    while num>=1:
        if num==1:
            box+=str(num)        
        else:
            box+=f"{str(num)} X "
            num= num - 1
    print(box)
    
factorial(5)

